// Nutritional values per 100g — the in-memory food reference table.
export const FOODS = [
  { name: "Grilled Chicken", calories: 165, protein: 31, carbs: 0, fats: 3.6 },
  { name: "White Rice", calories: 130, protein: 2.7, carbs: 28, fats: 0.3 },
  { name: "Banana", calories: 89, protein: 1.1, carbs: 23, fats: 0.3 },
  { name: "Egg", calories: 155, protein: 13, carbs: 1.1, fats: 11 },
  { name: "Oatmeal", calories: 68, protein: 2.4, carbs: 12, fats: 1.4 },
  { name: "Almonds", calories: 579, protein: 21, carbs: 22, fats: 50 },
  { name: "Broccoli", calories: 34, protein: 2.8, carbs: 7, fats: 0.4 },
  { name: "Salmon", calories: 208, protein: 20, carbs: 0, fats: 13 },
  { name: "Apple", calories: 52, protein: 0.3, carbs: 14, fats: 0.2 },
  { name: "Greek Yogurt", calories: 59, protein: 10, carbs: 3.6, fats: 0.4 },
  { name: "Whole Wheat Bread", calories: 247, protein: 13, carbs: 41, fats: 3.4 },
  { name: "Peanut Butter", calories: 588, protein: 25, carbs: 20, fats: 50 },
  { name: "Milk", calories: 42, protein: 3.4, carbs: 5, fats: 1 },
  { name: "Potato", calories: 77, protein: 2, carbs: 17, fats: 0.1 },
];

// Fallback used when a typed food is not in the database.
export const BASELINE = { calories: 150, protein: 5, carbs: 20, fats: 5 };

// Daily target thresholds per fitness goal.
export const GOALS = {
  weight_loss: { label: "Weight Loss", calories: 1600, protein: 140, carbs: 120, fats: 50 },
  maintenance: { label: "Maintenance", calories: 2000, protein: 120, carbs: 250, fats: 70 },
  muscle_gain: { label: "Muscle Gain", calories: 2600, protein: 180, carbs: 300, fats: 90 },
};

// Predefined values returned by the mock "AI image scanner".
export const SCAN_MOCKS = [
  { foodName: "Grilled Chicken", portionGrams: 200 },
  { foodName: "Salmon", portionGrams: 150 },
  { foodName: "Oatmeal", portionGrams: 250 },
  { foodName: "Greek Yogurt", portionGrams: 170 },
];
