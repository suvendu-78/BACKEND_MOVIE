import Async from "../util/Asyncs.js";
import ApiError from "../util/ApiError.js";
import Apiresponse from "../util/Apiresponse.js";
import { Data } from "../Model/model.js";
import bcrypt from "bcrypt";
import uploadMovieFiles from "../util/cloudnarty.js";
import Movie from "../Model/movie.js";
const Signup = Async(async (req, res) => {
  const { Name, Email, Mob, Password } = req.body;

  if (!Name) {
    throw new ApiError(404, "Name is Missing");
  }
  if (!Email) {
    throw new ApiError(404, "Email is Missing");
  }
  if (!Mob) {
    throw new ApiError(404, "Mobile number is Missing");
  }
  if (!Password) {
    throw new ApiError(404, "Password is Missing");
  }
  console.log(Name, Email);

  const UserExist = await Data.findOne({
    $or: [{ Email }, { Mob }],
  });

  if (UserExist) {
    throw new ApiError(404, "user is already exist");
  }
  const user = await Data.create({
    Name: Name.toLowerCase(),
    Mob,
    Email,
    Password,
  });
  const CreatedUser = await Data.findById(user._id).select(
    "-Password -refreshToken",
  );
  if (!CreatedUser) {
    throw new ApiError(400, "user object is not created");
  }
  return res
    .status(200)
    .json(new Apiresponse(200, CreatedUser, "user register successfully"));
});

// const Login = Async(async (req, res) => {
//   const { Email, Password } = req.body;
//   if (!Email) {
//     throw new ApiError(404, "Email is missing");
//   }
//   if (!Password) {
//     throw new ApiError(404, "password is missing");
//   }
//   const user = await Data.findOne({ Email });
//   if (!user) {
//     throw new ApiError(404, "user not found!");
//   }
//   const missMatch = await bcrypt.compare(Password, user.Password);
//   if (!missMatch) {
//     // throw new ApiError(404, "password is incorrect");
//     return res.status(400).json({
//       message: "Invalid password",
//     });
//   }
//   console.log(Email);
// });
const Login = Async(async (req, res) => {
  const { Email, Password } = req.body;

  if (!Email) {
    throw new ApiError(404, "Email is missing");
  }

  if (!Password) {
    throw new ApiError(404, "Password is missing");
  }

  const user = await Data.findOne({ Email });

  if (!user) {
    throw new ApiError(404, "User not found!");
  }

  const match = await bcrypt.compare(Password, user.Password);

  if (!match) {
    return res.status(400).json({
      message: "Invalid password",
    });
  }

  const loggedUser = await Data.findById(user._id).select(
    "-Password -refreshToken",
  );

  return res
    .status(200)
    .json(new Apiresponse(200, loggedUser, "Login successful"));
});
const Googlesignup = Async(async (req, res) => {
  const { Name, Email, Picture } = req.body;

  console.log("Google user:", Name, Email);

  // validation
  if (!Email) {
    throw new ApiError(400, "Email is missing");
  }

  // check if user already exists
  let user = await Data.findOne({ Email });

  // if user not exists → create new user
  if (!user) {
    user = await Data.create({
      Name: Name ? Name.toLowerCase() : "google user",
      Email,
      ProfilePic: Picture || "",
      Password: "", // no password for google user
      Mob: "", // optional
      isGoogleUser: true,
    });
  }

  // remove sensitive fields
  const CreatedUser = await Data.findById(user._id).select(
    "-Password -refreshToken",
  );

  if (!CreatedUser) {
    throw new ApiError(400, "Google user not created");
  }
});

const uploadMovie = Async(async (req, res) => {
  const {
    name,
    releaseDate,
    size,
    description,
    genre,
    rating,
    language,
    trailer,
  } = req.body;

  if (!req.files || !req.files.cover || !req.files.video) {
    throw new ApiError(400, "Cover and Video are required");
  }

  const coverPath = req.files.cover[0].path;
  const videoPath = req.files.video[0].path;

  const cloudData = await uploadMovieFiles(coverPath, videoPath);

  if (!cloudData) {
    throw new ApiError(500, "Cloud upload failed");
  }

  const movie = await Movie.create({
    name,
    description,
    trailer,
    size,

    posterUrl: cloudData.imageUrl,
    videoUrl: cloudData.videoUrl,

    genre: genre.split(","),

    language,

    imdbRating: rating,

    releaseYear: new Date(releaseDate).getFullYear(),
  });
  console.log("url", movie.posterUrl);
  console.log("url2", movie.videoUrl);
  return res
    .status(201)
    .json(new Apiresponse(201, movie, "Movie uploaded successfully"));
});

const getMovies = Async(async (req, res) => {
  const movies = await Movie.find().sort({ createdAt: -1 });

  return res
    .status(200)
    .json(new Apiresponse(200, movies, "Movies fetched successfully"));
});
export const GetSingleMovie = async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  res.json({ data: movie });
};

export { Signup, Login, Googlesignup, uploadMovie, getMovies };
