import ProgressBar from "./ProgressBar.jsx";

// Top-of-viewport visual dashboard: a large calorie budget bar plus three
// macro meters. Colors are driven by the backend `status` flag ("over"/"under").
export default function Dashboard({ summary }) {
  if (!summary) return null;
  const { totals, budget, percent, remaining, status } = summary;
  const over = status === "over";

  return (
    <section className="dashboard">
      <ProgressBar
        large
        label="Daily Calorie Budget"
        value={totals.calories}
        max={budget.calories}
        unit=" kcal"
        percent={percent.calories}
        over={over}
      />
      <p className={`remaining ${over ? "remaining--over" : ""}`}>
        {over
          ? `Over budget by ${Math.abs(remaining)} kcal`
          : `${remaining} kcal remaining`}
      </p>

      <div className="macros">
        <ProgressBar
          label="Protein"
          value={totals.protein}
          max={budget.protein}
          unit="g"
          percent={percent.protein}
          over={totals.protein > budget.protein}
        />
        <ProgressBar
          label="Carbs"
          value={totals.carbs}
          max={budget.carbs}
          unit="g"
          percent={percent.carbs}
          over={totals.carbs > budget.carbs}
        />
        <ProgressBar
          label="Fats"
          value={totals.fats}
          max={budget.fats}
          unit="g"
          percent={percent.fats}
          over={totals.fats > budget.fats}
        />
      </div>
    </section>
  );
}
