import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import foodRoutes from "./routes/foodRoutes.js";
import mealRoutes from "./routes/mealRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Health check.
app.get("/", (req, res) => res.json({ status: "ok", service: "calorie-tracker-api" }));

app.use("/api", foodRoutes);
app.use("/api", mealRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
