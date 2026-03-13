import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_Name,
  api_key: process.env.CLOUD_KEY,
  api_secret: process.env.CloudnaryAPI_SCERICET,
});

const uploadMovieFiles = async (coverPath, videoPath) => {
  try {
    if (!coverPath || !videoPath) return null;

    // ⭐ upload cover image
    const imageUpload = await cloudinary.uploader.upload(coverPath, {
      folder: "movie_covers",
      resource_type: "image",
    });

    const videoUpload = await cloudinary.uploader.upload(videoPath, {
      folder: "movies",
      resource_type: "video",
      chunk_size: 6000000, //
    });

    fs.unlinkSync(coverPath);
    fs.unlinkSync(videoPath);

    return {
      imageUrl: imageUpload.secure_url,
      videoUrl: videoUpload.secure_url,
      imageId: imageUpload.public_id,
      videoId: videoUpload.public_id,
    };
  } catch (error) {
    console.log("Cloudinary Upload Error:", error);

    // delete temp if fail
    if (coverPath && fs.existsSync(coverPath)) fs.unlinkSync(coverPath);
    if (videoPath && fs.existsSync(videoPath)) fs.unlinkSync(videoPath);

    return null;
  }
};

export default uploadMovieFiles;
