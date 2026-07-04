import { Movie } from "../model/schema/movie.mjs";
import { validationResult } from "express-validator";

// View All
export const movieList = async (request, response) => {
  try {
    const movieList = await Movie.find();
    const count = await Movie.countDocuments();

    response.status(200).send({
      count,
      data: movieList,
    });
  } catch (error) {
    response.status(500).send({
      message: "Failed to fetch movies",
      error: error.message,
    });
  }
};

// View Single
export const viewMovie = async (request, response) => {
  try {
    const movie = await Movie.findById(request.params.id);

    if (!movie) {
      return response.status(404).send({
        message: "Movie not found",
      });
    }

    response.status(200).send(movie);
  } catch (error) {
    response.status(500).send({
      message: "Failed to fetch movie",
      error: error.message,
    });
  }
};

// Add Movie
export const addMovie = async (request, response) => {
  const errors = validationResult(request);

  if (!errors.isEmpty()) {
    return response.status(400).json({
      errors: errors.array(),
    });
  }

  try {
    const newMovie = new Movie(request.body);
    await newMovie.save();

    response.status(201).send({
      message: "Movie added successfully!",
      data: newMovie,
    });
  } catch (error) {
    response.status(400).send({
      message: "Failed to add movie",
      error: error.message,
    });
  }
};

// Update Movie
export const movieUpdate = async (request, response) => {
  const errors = validationResult(request);

  if (!errors.isEmpty()) {
    return response.status(400).json({
      errors: errors.array(),
    });
  }

  try {
    const movie = await Movie.findByIdAndUpdate(
      request.params.id,
      request.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!movie) {
      return response.status(404).send({
        message: "Movie not found",
      });
    }

    response.status(200).send({
      message: "Movie updated successfully!",
      data: movie,
    });
  } catch (error) {
    response.status(400).send({
      message: "Failed to update movie",
      error: error.message,
    });
  }
};

// Delete Movie
export const movieDelete = async (request, response) => {
  try {
    const movie = await Movie.findByIdAndDelete(request.params.id);

    if (!movie) {
      return response.status(404).send({
        message: "Movie not found",
      });
    }

    response.status(200).send({
      message: "Movie deleted successfully!",
    });
  } catch (error) {
    response.status(500).send({
      message: "Delete failed",
      error: error.message,
    });
  }
};

// Bulk Delete
export const bulkDeleteMovies = async (request, response) => {
  try {
    const { ids } = request.body;

    await Movie.deleteMany({
      _id: {
        $in: ids,
      },
    });

    response.status(200).send({
      message: "Movies deleted successfully!",
    });
  } catch (error) {
    response.status(500).send({
      message: "Bulk delete failed",
      error: error.message,
    });
  }
};