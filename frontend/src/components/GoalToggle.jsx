// Fitness Goal toggle — switches the active calorie/macro budget without
// touching the logged meals. Order is fixed for a predictable left-to-right UI.
const ORDER = ["weight_loss", "maintenance", "muscle_gain"];

export default function GoalToggle({ goals, active, onChange }) {
  return (
    <div className="goal-toggle" role="tablist" aria-label="Fitness goal">
      {ORDER.filter((key) => goals[key]).map((key) => (
        <button
          key={key}
          role="tab"
          aria-selected={active === key}
          className={`goal-option ${active === key ? "is-active" : ""}`}
          onClick={() => onChange(key)}
        >
          {goals[key].label}
        </button>
      ))}
    </div>
  );
}
