import mongoose, { Schema } from "mongoose";

const movieSchema = new Schema({
  title: {
    type: mongoose.Schema.Types.String,
    required: true,
    trim: true,
  },
  director: {
    type: mongoose.Schema.Types.String,
    required: true,
    trim: true,
  },
  genre: {
    type: mongoose.Schema.Types.String,
    required: true,
    trim: true,
  },
  year: {
    type: mongoose.Schema.Types.Number,
    required: true,
  },
});

export const Movie = mongoose.model("Movies", movieSchema);