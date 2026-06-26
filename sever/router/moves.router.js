import { Router } from "express";
import movies from "../utilis/movieSampledta.js";

const movesRouter = Router();
movesRouter.get("/", (req, res) => {
  res.send("Movies route");
});
movesRouter.get("/:id", (req, res) => {
  const movieId = req.params.id;
  const movie = movies.find((m) => m.id === parseInt(movieId));
  if (!movie) {
    return res.status(404).send("Movie not found");
  }
  res.send(movie);
});
movesRouter.post("/", (req, res) => {
  res.send("Create a new movie");
});
movesRouter.put("/:id", (req, res) => {
  const movieId = req.params.id;
  const movie = movies.find((m) => m.id === parseInt(movieId));
  if (!movie) {
    return res.status(404).send("Movie not found");
  }
  res.send(movie);
});
movesRouter.delete("/:id", (req, res) => {
  const movieId = req.params.id;
  const movie = movies.find((m) => m.id === parseInt(movieId));
  if (!movie) {
    return res.status(404).send("Movie not found");
  }
  res.send(movie);
});


export default movesRouter;