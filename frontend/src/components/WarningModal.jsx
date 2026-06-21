// Pops the moment a newly added item pushes the user over their calorie budget.
export default function WarningModal({ open, onClose, overBy }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="alertdialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">⚠️</div>
        <h2>Daily Budget Exceeded!</h2>
        <p>
          You&apos;ve gone over your daily calorie target
          {typeof overBy === "number" ? ` by ${overBy} kcal` : ""}.
        </p>
        <button className="btn btn-primary" onClick={onClose}>
          Got it
        </button>
      </div>
    </div>
  );
}
