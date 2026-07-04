import { Router } from "express";
import { checkSchema } from "express-validator";

import { movieAddValidation } from "../model/validation/movieValidation.js";
import { validate } from "../middleware.js";

import {
  movieList,
  viewMovie,
  addMovie,
  movieUpdate,
  movieDelete,
  bulkDeleteMovies,
} from "../controller/movies.controller.js";

const moviesRouter = Router();

moviesRouter.get("/", movieList);

moviesRouter.get("/:id", viewMovie);

moviesRouter.post(
  "/",
  checkSchema(movieAddValidation),
  validate,
  addMovie
);

moviesRouter.put(
  "/:id",
  checkSchema(movieAddValidation),
  validate,
  movieUpdate
);

moviesRouter.delete("/:id", movieDelete);

moviesRouter.delete("/", bulkDeleteMovies);

export default moviesRouter;