import { Router } from "express";
import { getFoods, scanImage } from "../controllers/foodController.js";

const router = Router();

// GET /api/foods — full food reference list (autocomplete / display).
router.get("/foods", getFoods);

// POST /api/scan — simulate the AI photo scanner, returns mock food + portion.
router.post("/scan", scanImage);

export default router;
