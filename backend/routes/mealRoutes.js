import { Router } from "express";
import {
  addMeal,
  getMeals,
  deleteMeal,
  getSummary,
  getGoals,
} from "../controllers/mealController.js";

const router = Router();

// GET  /api/goals    — fitness-goal threshold configs for the toggle.
router.get("/goals", getGoals);

// GET  /api/summary  — aggregate totals vs the selected goal budget + status flag.
router.get("/summary", getSummary);

// CRUD for logged meals.
router.get("/meals", getMeals);
router.post("/meals", addMeal);
router.delete("/meals/:id", deleteMeal);

export default router;
