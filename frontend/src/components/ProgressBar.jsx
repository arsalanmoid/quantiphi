// A single horizontal meter. `over` flips it to the crimson warning palette.
// The bar caps its fill width at 100% but still reports the true percentage.
export default function ProgressBar({ label, value, max, unit, percent, over, large }) {
  const width = Math.min(percent, 100);
  return (
    <div className={`meter ${large ? "meter--large" : ""} ${over ? "meter--over" : ""}`}>
      <div className="meter-head">
        <span className="meter-label">{label}</span>
        <span className="meter-values">
          {value}
          {unit} <span className="meter-max">/ {max}{unit}</span>
        </span>
      </div>
      <div className="meter-track">
        <div className="meter-fill" style={{ width: `${width}%` }} />
      </div>
      <div className="meter-foot">{percent}%</div>
    </div>
  );
}
