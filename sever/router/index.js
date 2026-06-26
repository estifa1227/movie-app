import { Router } from "express";
import movesrouter from "./moves.router.js";

const router = Router();
router.use("/movies", movesrouter);

export default router;