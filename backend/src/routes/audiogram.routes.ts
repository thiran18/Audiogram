import { Router } from "express";
import { saveAudiogram, getAudiograms } from "../controllers/audiogram.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/", authMiddleware, saveAudiogram);
router.get("/", authMiddleware, getAudiograms);

export default router;
