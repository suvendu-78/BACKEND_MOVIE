import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
    },

    posterUrl: {
      type: String,
      required: true,
    },

    posterId: {
      type: String, // ⭐ cloudinary public id
    },

    videoUrl: {
      type: String,
      required: true,
    },

    videoId: {
      type: String, // ⭐ cloudinary public id
    },

    genre: {
      type: [String], // ⭐ multiple genre support
    },

    language: {
      type: String,
    },

    releaseYear: {
      type: Number,
    },

    size: {
      type: String,
    },

    imdbRating: {
      type: Number,
    },

    trailer: {
      type: String,
    },
  },
  {
    timestamps: true, // ⭐ auto createdAt updatedAt
  },
);

const Movie = mongoose.model("Movie", movieSchema);

export default Movie;
