import { Router } from "express";
import {
  getPosters,
  createPoster,
  updatePoster,
  deletePoster,
} from "./poster.controller.js";


import { upload } from "../../middlewares/upload.js";

const router = Router();

router.get("/", getPosters);
router.post("/", upload.single('imagen'), createPoster);
router.put("/:id", updatePoster);
router.delete("/:id", deletePoster);

export default router;
