import { Router } from "express";
import moviesRouter from "./movies.router.js";
import userRouter from "./user.router.js";

const router = Router();
router.use("/movies", moviesRouter);
router.use("/users", userRouter);

export default router;