import { Router } from "express";
import {
  getPosters,
  createPoster,
  updatePoster,
  deletePoster,
} from "./poster.controller.js";

const router = Router();

router.get("/", getPosters);
router.post("/", createPoster);
router.put("/:id", updatePoster);
router.delete("/:id", deletePoster);

export default router;
