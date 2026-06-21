import { FOODS, SCAN_MOCKS } from "../data/foods.js";

// Return the full food reference list (used for autocomplete in the UI).
export const getFoods = (req, res) => {
  const foods = [...FOODS].sort((a, b) => a.name.localeCompare(b.name));
  res.json(foods);
};

// Simulate an AI photo scan — returns predefined food + portion to auto-fill the form.
export const scanImage = (req, res) => {
  const mock = SCAN_MOCKS[Math.floor(Math.random() * SCAN_MOCKS.length)];
  res.json(mock);
};
