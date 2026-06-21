import { useEffect, useRef, useState } from "react";
import GoalToggle from "./components/GoalToggle.jsx";
import Dashboard from "./components/Dashboard.jsx";
import LoggingPanel from "./components/LoggingPanel.jsx";
import MealHistory from "./components/MealHistory.jsx";
import WarningModal from "./components/WarningModal.jsx";
import "./App.css";

function App() {
  const [goals, setGoals] = useState({});
  const [goal, setGoal] = useState("maintenance");
  const [foods, setFoods] = useState([]);
  const [meals, setMeals] = useState([]);
  const [summary, setSummary] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [warning, setWarning] = useState(false);

  // Track the previous over/under status so the modal only fires on the
  // transition into "over" — not on every refresh while already over.
  const wasOver = useRef(false);

  const refreshSummary = async (forGoal) => {
    const res = await fetch(`http://localhost:4000/api/summary?goal=${forGoal}`);
    const s = await res.json();
    setSummary(s);
    if (s.status === "over" && !wasOver.current) setWarning(true);
    wasOver.current = s.status === "over";
    return s;
  };

  // Initial load: goals, foods, meals, and the maintenance summary.
  useEffect(() => {
    (async () => {
      try {
        const [g, f, m] = await Promise.all([
          fetch("http://localhost:4000/api/goals").then((r) => r.json()),
          fetch("http://localhost:4000/api/foods").then((r) => r.json()),
          fetch("http://localhost:4000/api/meals").then((r) => r.json()),
        ]);
        setGoals(g);
        setFoods(f);
        setMeals(m);
        await refreshSummary(goal);
      } catch (err) {
        setError(err.message);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGoalChange = async (key) => {
    setGoal(key);
    try {
      // Recalculate thresholds for the new goal without wiping logged meals.
      await refreshSummary(key);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAdd = async (foodName, grams) => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("http://localhost:4000/api/meals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ foodName, portionGrams: grams }),
      });
      if (!res.ok) throw new Error((await res.json()).error || "Failed to add meal");
      const m = await fetch("http://localhost:4000/api/meals").then((r) => r.json());
      setMeals(m);
      await refreshSummary(goal);
    } finally {
      setBusy(false);
    }
  };

  const handleScan = () =>
    fetch("http://localhost:4000/api/scan", { method: "POST" }).then((r) => r.json());

  const handleDelete = async (id) => {
    setError("");
    try {
      await fetch(`http://localhost:4000/api/meals/${id}`, { method: "DELETE" });
      const m = await fetch("http://localhost:4000/api/meals").then((r) => r.json());
      setMeals(m);
      await refreshSummary(goal);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>🥗 Calorie Tracker</h1>
          <p className="subtitle">Your daily food journal &amp; macro dashboard</p>
        </div>
        <GoalToggle goals={goals} active={goal} onChange={handleGoalChange} />
      </header>

      {error && <p className="banner-error">{error}</p>}

      <Dashboard summary={summary} />

      <div className="content-grid">
        <LoggingPanel foods={foods} onAdd={handleAdd} onScan={handleScan} busy={busy} />
        <MealHistory meals={meals} onDelete={handleDelete} />
      </div>

      <WarningModal
        open={warning}
        onClose={() => setWarning(false)}
        overBy={summary ? Math.abs(summary.remaining) : undefined}
      />
    </div>
  );
}

export default App;
