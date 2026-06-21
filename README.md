# Calorie Tracker & Macro Dashboard

A health-tracking prototype that serves as a daily food journal. It calculates
nutritional intake in real time, manages a strict calorie budget, and visually
warns the user when they overeat.

## Features

- **Logging panel** — type a food + portion (grams), or use the mock "Image
  Upload" button that simulates an AI photo scanner and auto-fills the inputs.
- **Visual dashboard** — a large Daily Calorie Budget bar plus three macro
  meters (Protein, Carbs, Fats).
- **Dynamic feedback** — the bar fills green/blue while under budget and turns
  crimson with a "Daily Budget Exceeded!" modal the moment you go over.
- **Daily history** — a grid of logged meals, each deletable, with the
  dashboard updating in real time.
- **Fitness Goal toggle** — Weight Loss / Maintenance / Muscle Gain switches the
  target thresholds without wiping logged meals.

## Tech

- **Frontend:** React + Vite
- **Backend:** Node + Express, in-memory state (no database — prototype)

## Running locally

Backend (port 4000):

```bash
cd backend
npm install
npm run dev
```

Frontend (port 5173):

```bash
cd frontend
npm install
npm run dev
```

Then open the URL Vite prints (e.g. http://localhost:5173).
