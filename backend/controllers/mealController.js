import { randomUUID } from "crypto";
import { FOODS, BASELINE, GOALS } from "../data/foods.js";

const round = (n) => Math.round(n * 10) / 10;

// In-memory meal journal for the prototype (resets on server restart).
const meals = [];

// Nutrient Scaling Algorithm: scale a food's per-100g values to the given portion.
const scaleNutrients = (base, portionGrams) => {
  const factor = portionGrams / 100;
  return {
    calories: Math.round(base.calories * factor),
    protein: round(base.protein * factor),
    carbs: round(base.carbs * factor),
    fats: round(base.fats * factor),
  };
};

// POST /api/meals — look up the food, scale it to the portion, and store the meal.
export const addMeal = (req, res) => {
  const { foodName, portionGrams } = req.body;
  const grams = Number(portionGrams);

  if (!foodName || !foodName.trim()) {
    return res.status(400).json({ error: "foodName is required" });
  }
  if (!grams || grams <= 0) {
    return res.status(400).json({ error: "portionGrams must be greater than 0" });
  }

  // case-insensitive lookup; fall back to a generic baseline for unknown foods
  const food = FOODS.find((f) => f.name.toLowerCase() === foodName.trim().toLowerCase());
  const base = food || BASELINE;

  const scaled = scaleNutrients(base, grams);
  const meal = {
    _id: randomUUID(),
    foodName: foodName.trim(),
    portionGrams: grams,
    ...scaled,
    createdAt: new Date().toISOString(),
  };
  meals.unshift(meal); // newest first

  res.status(201).json(meal);
};

// GET /api/meals — all logged meals, newest first.
export const getMeals = (req, res) => {
  res.json(meals);
};

// DELETE /api/meals/:id — remove a logged meal.
export const deleteMeal = (req, res) => {
  const idx = meals.findIndex((m) => m._id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Meal not found" });
  meals.splice(idx, 1);
  res.json({ message: "deleted" });
};

// GET /api/summary?goal=maintenance — aggregate totals vs the goal budget + status flag.
export const getSummary = (req, res) => {
  const goalKey = req.query.goal || "maintenance";
  const budget = GOALS[goalKey] || GOALS.maintenance;

  const totals = meals.reduce(
    (acc, m) => ({
      calories: acc.calories + m.calories,
      protein: acc.protein + m.protein,
      carbs: acc.carbs + m.carbs,
      fats: acc.fats + m.fats,
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  );

  const pct = (val, max) => (max > 0 ? Math.round((val / max) * 100) : 0);

  res.json({
    goal: goalKey,
    budget,
    totals: {
      calories: Math.round(totals.calories),
      protein: round(totals.protein),
      carbs: round(totals.carbs),
      fats: round(totals.fats),
    },
    remaining: Math.round(budget.calories - totals.calories),
    // validation status flag that drives the frontend color layout
    status: totals.calories > budget.calories ? "over" : "under",
    percent: {
      calories: pct(totals.calories, budget.calories),
      protein: pct(totals.protein, budget.protein),
      carbs: pct(totals.carbs, budget.carbs),
      fats: pct(totals.fats, budget.fats),
    },
  });
};

// GET /api/goals — all goal threshold configs for the toggle.
export const getGoals = (req, res) => {
  res.json(GOALS);
};
