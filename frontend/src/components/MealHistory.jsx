// Daily history grid. Each row shows the scaled nutrients and a trash button
// that deletes the meal, which lowers the dashboard bars in real time.
export default function MealHistory({ meals, onDelete }) {
  return (
    <section className="card meal-history">
      <h2 className="card-title">Today&apos;s Journal</h2>

      {meals.length === 0 ? (
        <p className="empty">No meals logged yet. Add one to get started.</p>
      ) : (
        <ul className="meal-list">
          <li className="meal-row meal-row--head">
            <span>Food</span>
            <span>Portion</span>
            <span>Calories</span>
            <span>P / C / F</span>
            <span></span>
          </li>
          {meals.map((m) => (
            <li key={m._id} className="meal-row">
              <span className="meal-name">{m.foodName}</span>
              <span>{m.portionGrams} g</span>
              <span>{m.calories} kcal</span>
              <span className="meal-macros">
                {m.protein} / {m.carbs} / {m.fats} g
              </span>
              <button
                className="trash-btn"
                aria-label={`Delete ${m.foodName}`}
                onClick={() => onDelete(m._id)}
              >
                🗑️
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
