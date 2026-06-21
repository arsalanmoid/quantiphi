import { useEffect, useRef, useState } from "react";

// Logging panel: type a food name + portion weight, or hit the mock "Image
// Upload" button which asks the backend for predefined values and auto-fills.
export default function LoggingPanel({ foods, onAdd, onScan, busy }) {
  const [foodName, setFoodName] = useState("");
  const [portion, setPortion] = useState("");
  const [error, setError] = useState("");

  // Custom autocomplete state (replaces the unstyleable native <datalist>).
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(-1);
  const fieldRef = useRef(null);

  // Foods whose name contains the current query (case-insensitive).
  const query = foodName.trim().toLowerCase();
  const matches = foods.filter((f) => f.name.toLowerCase().includes(query));
  const showList = open && matches.length > 0;

  // Close the dropdown on any click outside the field.
  useEffect(() => {
    const onClickAway = (e) => {
      if (fieldRef.current && !fieldRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClickAway);
    return () => document.removeEventListener("mousedown", onClickAway);
  }, []);

  const pick = (name) => {
    setFoodName(name);
    setOpen(false);
    setHighlight(-1);
  };

  const onKeyDown = (e) => {
    if (!showList) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((h) => (h + 1) % matches.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => (h - 1 + matches.length) % matches.length);
    } else if (e.key === "Enter" && highlight >= 0) {
      e.preventDefault();
      pick(matches[highlight].name);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!foodName.trim()) return setError("Enter a food name.");
    const grams = Number(portion);
    if (!grams || grams <= 0) return setError("Enter a portion weight in grams.");
    try {
      await onAdd(foodName.trim(), grams);
      setFoodName("");
      setPortion("");
      setOpen(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const scan = async () => {
    setError("");
    try {
      const mock = await onScan();
      // Auto-fill the inputs simulating an AI food-photo scan.
      setFoodName(mock.foodName);
      setPortion(String(mock.portionGrams));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="card logging-panel">
      <h2 className="card-title">Log a Food Item</h2>
      <form onSubmit={submit}>
        <div className="field" ref={fieldRef}>
          <span>Food name</span>
          <div className="combobox">
            <input
              type="text"
              placeholder="e.g. Grilled Chicken"
              value={foodName}
              autoComplete="off"
              onChange={(e) => {
                setFoodName(e.target.value);
                setOpen(true);
                setHighlight(-1);
              }}
              onFocus={() => setOpen(true)}
              onKeyDown={onKeyDown}
            />
            {showList && (
              <ul className="combobox-list">
                {matches.map((f, i) => (
                  <li
                    key={f._id || f.name}
                    className={`combobox-option ${i === highlight ? "is-active" : ""}`}
                    onMouseDown={(e) => {
                      // mousedown fires before input blur, so the pick sticks.
                      e.preventDefault();
                      pick(f.name);
                    }}
                    onMouseEnter={() => setHighlight(i)}
                  >
                    <span className="opt-name">{f.name}</span>
                    <span className="opt-cal">{f.calories} kcal / 100g</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <label className="field">
          <span>Portion (grams)</span>
          <input
            type="number"
            min="1"
            placeholder="200"
            value={portion}
            onChange={(e) => setPortion(e.target.value)}
          />
        </label>

        {error && <p className="form-error">{error}</p>}

        <div className="logging-actions">
          <button type="submit" className="btn btn-primary" disabled={busy}>
            Add to Journal
          </button>
          <button type="button" className="btn btn-ghost" onClick={scan} disabled={busy}>
            📷 Image Upload
          </button>
        </div>
      </form>
    </section>
  );
}
