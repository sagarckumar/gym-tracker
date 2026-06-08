import React, { useState, useEffect, useCallback } from "react";

const S = {
  app: {
    width: "100%",
    maxWidth: "480px",
    margin: "0 auto",
    padding: "16px",
    fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
    background: "#f8fafc",
    minHeight: "100vh",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
    marginTop: "16px",
  },
  dayCard: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "16px",
    cursor: "pointer",
    textAlign: "left",
    width: "100%",
  },
  dayNum: {
    fontSize: "11px",
    fontWeight: 600,
    color: "#6366f1",
    textTransform: "uppercase",
    letterSpacing: ".06em",
    marginBottom: "4px",
  },
  dayName: {
    fontSize: "14px",
    fontWeight: 500,
    color: "#1e293b",
    lineHeight: 1.3,
  },
  dayExs: { fontSize: "12px", color: "#94a3b8", marginTop: "4px" },
  exCard: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "16px 20px",
    marginBottom: "10px",
  },
  exName: {
    fontSize: "16px",
    fontWeight: 500,
    color: "#1e293b",
    marginBottom: "10px",
  },
  histBox: {
    background: "#f8fafc",
    borderRadius: "10px",
    padding: "10px 12px",
    marginBottom: "12px",
    lineHeight: 1.7,
  },
  histLabel: {
    fontSize: "11px",
    fontWeight: 600,
    color: "#94a3b8",
    textTransform: "uppercase",
    letterSpacing: ".05em",
    marginBottom: "5px",
  },
  setRow: {
    display: "grid",
    gridTemplateColumns: "1fr 20px 1fr 32px",
    alignItems: "center",
    gap: "6px",
    marginBottom: "8px",
  },
  setLabel: { fontSize: "12px", color: "#94a3b8", marginBottom: "4px" },
  numInput: {
    width: "100%",
    padding: "8px 10px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
    color: "#1e293b",
    fontSize: "15px",
    textAlign: "center",
    outline: "none",
  },
  addSetBtn: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "13px",
    color: "#6366f1",
    background: "rgba(99,102,241,0.07)",
    border: "1px dashed rgba(99,102,241,0.4)",
    borderRadius: "10px",
    padding: "7px 12px",
    cursor: "pointer",
    width: "100%",
    marginTop: "4px",
  },
  saveBar: {
    padding: "12px 0 4px",
    marginTop: "16px",
    borderTop: "1px solid #e2e8f0",
  },
  btnPrimary: {
    background: "#6366f1",
    color: "#fff",
    border: "none",
    padding: "10px 18px",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
  },
  btnGhost: {
    background: "transparent",
    border: "1px solid #e2e8f0",
    color: "#64748b",
    padding: "8px 14px",
    borderRadius: "10px",
    fontSize: "13px",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
  },
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    zIndex: 100,
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "16px",
    overflowY: "auto",
  },
  modal: {
    background: "#fff",
    borderRadius: "20px",
    padding: "24px",
    width: "100%",
    maxWidth: "440px",
    marginTop: "32px",
  },
  daySection: {
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "16px",
    marginBottom: "12px",
  },
  textInput: {
    width: "100%",
    padding: "9px 12px",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    background: "#f8fafc",
    color: "#1e293b",
    fontSize: "14px",
    outline: "none",
  },
  addExBtn: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "13px",
    color: "#6366f1",
    background: "rgba(99,102,241,0.07)",
    border: "1px dashed rgba(99,102,241,0.4)",
    borderRadius: "10px",
    padding: "7px 12px",
    cursor: "pointer",
    width: "100%",
    marginTop: "4px",
  },
  removeBtn: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    color: "#94a3b8",
    padding: "4px",
    fontSize: "18px",
    lineHeight: 1,
  },
  toast: {
    position: "fixed",
    bottom: "24px",
    left: "50%",
    transform: "translateX(-50%)",
    background: "#1e1b4b",
    color: "#fff",
    padding: "10px 20px",
    borderRadius: "20px",
    fontSize: "13px",
    zIndex: 200,
    pointerEvents: "none",
  },
  hintBox: {
    marginTop: "24px",
    padding: "12px 14px",
    background: "#f1f5f9",
    borderRadius: "10px",
    fontSize: "12px",
    color: "#94a3b8",
    lineHeight: 1.6,
  },
  sectionLabel: {
    fontSize: "11px",
    fontWeight: 600,
    color: "#94a3b8",
    textTransform: "uppercase",
    letterSpacing: ".07em",
    marginBottom: "7px",
  },
};

const DAYS_DEFAULT = [
  {
    name: "Upper Body Push",
    exercises: [
      "Bench Press",
      "Overhead Press",
      "Incline Dumbbell Press",
      "Tricep Pushdown",
      "Lateral Raises",
    ],
  },
  {
    name: "Lower Body",
    exercises: [
      "Squat",
      "Leg Press",
      "Romanian Deadlift",
      "Leg Curl",
      "Calf Raises",
    ],
  },
  {
    name: "Pull & Back",
    exercises: [
      "Deadlift",
      "Barbell Row",
      "Pull-Ups",
      "Face Pulls",
      "Bicep Curls",
    ],
  },
  {
    name: "Shoulders & Arms",
    exercises: [
      "Arnold Press",
      "Cable Lateral Raise",
      "Preacher Curl",
      "Skull Crushers",
      "Hammer Curls",
    ],
  },
  {
    name: "Legs Volume",
    exercises: [
      "Front Squat",
      "Bulgarian Split Squat",
      "Hack Squat",
      "Leg Extension",
      "Hip Thrust",
    ],
  },
  {
    name: "Push Volume",
    exercises: [
      "Dips",
      "Cable Fly",
      "Machine Press",
      "Overhead Tricep",
      "Chest Dips",
    ],
  },
  {
    name: "Full Body Accessory",
    exercises: [
      "Farmers Walk",
      "Goblet Squat",
      "Cable Row",
      "Landmine Press",
      "Core Circuit",
    ],
  },
];

function loadState() {
  try {
    const days = localStorage.getItem("gymDays");
    const history = localStorage.getItem("gymHistory");
    return {
      days: days
        ? JSON.parse(days)
        : DAYS_DEFAULT.map((d) => ({ ...d, exercises: [...d.exercises] })),
      history: history ? JSON.parse(history) : {},
    };
  } catch {
    return {
      days: DAYS_DEFAULT.map((d) => ({ ...d, exercises: [...d.exercises] })),
      history: {},
    };
  }
}

function saveState(days, history) {
  localStorage.setItem("gymDays", JSON.stringify(days));
  localStorage.setItem("gymHistory", JSON.stringify(history));
}

function hKey(dayIdx, exName) {
  return `d${dayIdx}__${exName}`;
}

export default function App() {
  const [days, setDays] = useState(() => loadState().days);
  const [history, setHistory] = useState(() => loadState().history);
  const [view, setView] = useState("dashboard");
  const [activeDayIdx, setActiveDayIdx] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [editDraft, setEditDraft] = useState([]);
  const [expandedDay, setExpandedDay] = useState(0);
  const [sets, setSets] = useState({});
  const [toast, setToast] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    saveState(days, history);
  }, [days, history]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2200);
  }, []);

  function openDay(idx) {
    setActiveDayIdx(idx);
    const initSets = {};
    days[idx].exercises.forEach((ex) => {
      initSets[ex] = [{ w: "", r: "" }];
    });
    setSets(initSets);
    setView("day");
  }

  function openEdit() {
    setEditDraft(
      days.map((d) => ({ name: d.name, exercises: [...d.exercises] })),
    );
    setExpandedDay(0);
    setEditOpen(true);
  }

  function saveEdit() {
    const updated = editDraft.map((d) => ({
      name: d.name.trim() || d.name,
      exercises: d.exercises.filter((e) => e.trim()),
    }));
    setDays(updated);
    setEditOpen(false);
    showToast("Changes saved");
  }

  function updateDraftDayName(i, val) {
    setEditDraft((prev) => {
      const n = [...prev];
      n[i] = { ...n[i], name: val };
      return n;
    });
  }

  function updateDraftExName(di, ei, val) {
    setEditDraft((prev) => {
      const n = [...prev];
      const exs = [...n[di].exercises];
      exs[ei] = val;
      n[di] = { ...n[di], exercises: exs };
      return n;
    });
  }

  function removeDraftEx(di, ei) {
    setEditDraft((prev) => {
      const n = [...prev];
      const exs = [...n[di].exercises];
      exs.splice(ei, 1);
      n[di] = { ...n[di], exercises: exs };
      return n;
    });
  }

  function addDraftEx(di) {
    setEditDraft((prev) => {
      const n = [...prev];
      n[di] = { ...n[di], exercises: [...n[di].exercises, ""] };
      return n;
    });
  }

  function addSet(exName) {
    setSets((prev) => ({
      ...prev,
      [exName]: [...(prev[exName] || []), { w: "", r: "" }],
    }));
  }

  function removeSet(exName, idx) {
    setSets((prev) => {
      const cur = prev[exName] || [];
      if (cur.length <= 1) return prev;
      const n = [...cur];
      n.splice(idx, 1);
      return { ...prev, [exName]: n };
    });
  }

  function updateSet(exName, idx, field, val) {
    setSets((prev) => {
      const cur = [...(prev[exName] || [])];
      cur[idx] = { ...cur[idx], [field]: val };
      return { ...prev, [exName]: cur };
    });
  }

  function saveWorkout() {
    const day = days[activeDayIdx];
    const dateStr = new Date().toLocaleDateString("en-IE", {
      day: "numeric",
      month: "short",
    });
    let saved = 0;
    const newHistory = { ...history };
    day.exercises.forEach((ex) => {
      const s = sets[ex] || [];
      if (!s.some((row) => row.w || row.r)) return;
      const key = hKey(activeDayIdx, ex);
      const prev = newHistory[key] ? [...newHistory[key]] : [];
      prev.push({ date: dateStr, sets: s.map((r) => ({ w: r.w, r: r.r })) });
      newHistory[key] = prev.slice(-4);
      saved++;
    });
    setHistory(newHistory);
    showToast(
      saved > 0
        ? `Saved ${saved} exercise${saved !== 1 ? "s" : ""}!`
        : "Nothing entered yet",
    );
    if (saved > 0) setTimeout(() => setView("dashboard"), 700);
  }

  const dateStr = new Date().toLocaleDateString("en-IE", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  return (
    <div style={S.app}>
      {view === "dashboard" && (
        <>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "16px",
            }}
          >
            <div>
              <div
                style={{ fontSize: "20px", fontWeight: 600, color: "#1e293b" }}
              >
                My Split
              </div>
              <div
                style={{ fontSize: "13px", color: "#94a3b8", marginTop: "2px" }}
              >
                {dateStr}
              </div>
            </div>
            <button style={S.btnPrimary} onClick={openEdit}>
              ✏️ Edit Days
            </button>
          </div>

          <div style={S.grid}>
            {days.map((d, i) => {
              const hasHistory = d.exercises.some(
                (ex) => history[hKey(i, ex)]?.length,
              );
              return (
                <button key={i} style={S.dayCard} onClick={() => openDay(i)}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <div style={S.dayNum}>Day {i + 1}</div>
                    {hasHistory && (
                      <span
                        style={{
                          width: "7px",
                          height: "7px",
                          borderRadius: "50%",
                          background: "#6366f1",
                          display: "inline-block",
                        }}
                      />
                    )}
                  </div>
                  <div style={S.dayName}>{d.name}</div>
                  <div style={S.dayExs}>
                    {d.exercises.length} exercise
                    {d.exercises.length !== 1 ? "s" : ""}
                  </div>
                </button>
              );
            })}
          </div>

          <div style={S.hintBox}>
            ↻ Rolling cycle — open whichever day comes next regardless of
            calendar date.
          </div>
        </>
      )}

      {view === "day" && activeDayIdx !== null && (
        <>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "16px",
            }}
          >
            <button style={S.btnGhost} onClick={() => setView("dashboard")}>
              ← Back
            </button>
            <div>
              <div
                style={{
                  fontSize: "10px",
                  color: "#6366f1",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: ".07em",
                }}
              >
                Day {activeDayIdx + 1}
              </div>
              <div
                style={{ fontSize: "17px", fontWeight: 500, color: "#1e293b" }}
              >
                {days[activeDayIdx].name}
              </div>
            </div>
          </div>

          {days[activeDayIdx].exercises.map((ex) => {
            const key = hKey(activeDayIdx, ex);
            const hist = (history[key] || []).slice(-4);
            const curSets = sets[ex] || [{ w: "", r: "" }];
            return (
              <div key={ex} style={S.exCard}>
                <div style={S.exName}>{ex}</div>
                <div style={S.histBox}>
                  <div style={S.histLabel}>Previous</div>
                  {hist.length === 0 ? (
                    <span
                      style={{
                        color: "#94a3b8",
                        fontStyle: "italic",
                        fontSize: "12px",
                      }}
                    >
                      First session for this exercise
                    </span>
                  ) : (
                    hist.map((h, hi) => (
                      <div key={hi} style={{ fontSize: "12px" }}>
                        <span style={{ color: "#94a3b8", fontSize: "11px" }}>
                          {h.date}
                        </span>
                        {"  "}
                        {h.sets
                          .map((s) => `${s.w || "—"}kg × ${s.r || "—"}`)
                          .join(", ")}
                      </div>
                    ))
                  )}
                </div>
                {curSets.map((s, i) => (
                  <div key={i} style={{ marginBottom: "8px" }}>
                    <div style={S.setLabel}>Set {i + 1}</div>
                    <div style={S.setRow}>
                      <input
                        style={S.numInput}
                        type="number"
                        inputMode="decimal"
                        placeholder="kg"
                        value={s.w}
                        onChange={(e) => updateSet(ex, i, "w", e.target.value)}
                        min="0"
                        step="0.5"
                      />
                      <div
                        style={{
                          textAlign: "center",
                          color: "#94a3b8",
                          fontSize: "13px",
                        }}
                      >
                        ×
                      </div>
                      <input
                        style={S.numInput}
                        type="number"
                        inputMode="numeric"
                        placeholder="reps"
                        value={s.r}
                        onChange={(e) => updateSet(ex, i, "r", e.target.value)}
                        min="0"
                        step="1"
                      />
                      <button
                        style={{
                          ...S.removeBtn,
                          opacity: curSets.length <= 1 ? 0.25 : 1,
                        }}
                        onClick={() => removeSet(ex, i)}
                        disabled={curSets.length <= 1}
                      >
                        −
                      </button>
                    </div>
                  </div>
                ))}
                <button style={S.addSetBtn} onClick={() => addSet(ex)}>
                  + Add set
                </button>
              </div>
            );
          })}

          <div style={S.saveBar}>
            <button
              style={{
                ...S.btnPrimary,
                width: "100%",
                padding: "13px",
                fontSize: "15px",
                borderRadius: "14px",
                justifyContent: "center",
              }}
              onClick={saveWorkout}
            >
              💾 Save Session
            </button>
          </div>
        </>
      )}

      {editOpen && (
        <div
          style={S.overlay}
          onClick={(e) => e.target === e.currentTarget && setEditOpen(false)}
        >
          <div style={S.modal}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px",
              }}
            >
              <div
                style={{ fontSize: "17px", fontWeight: 500, color: "#1e293b" }}
              >
                Edit Days & Workouts
              </div>
              <button style={S.btnGhost} onClick={() => setEditOpen(false)}>
                ✕
              </button>
            </div>
            {editDraft.map((d, i) => (
              <div key={i} style={S.daySection}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                  }}
                  onClick={() => setExpandedDay(expandedDay === i ? -1 : i)}
                >
                  <div>
                    <div style={{ ...S.dayNum, marginBottom: "2px" }}>
                      Day {i + 1}
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        fontWeight: 500,
                        color: "#64748b",
                      }}
                    >
                      {d.name || "Unnamed"}
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <span style={{ fontSize: "12px", color: "#94a3b8" }}>
                      {d.exercises.filter((e) => e.trim()).length} ex
                    </span>
                    <span style={{ color: "#94a3b8" }}>
                      {expandedDay === i ? "▲" : "▼"}
                    </span>
                  </div>
                </div>
                {expandedDay === i && (
                  <div
                    style={{
                      borderTop: "1px solid #e2e8f0",
                      paddingTop: "10px",
                      marginTop: "10px",
                    }}
                  >
                    <div style={S.sectionLabel}>Day name</div>
                    <input
                      style={{ ...S.textInput, marginBottom: "12px" }}
                      type="text"
                      value={d.name}
                      placeholder={`Day ${i + 1} name`}
                      onChange={(e) => updateDraftDayName(i, e.target.value)}
                    />
                    <div style={S.sectionLabel}>Exercises</div>
                    {d.exercises.map((ex, j) => (
                      <div
                        key={j}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          marginBottom: "7px",
                        }}
                      >
                        <input
                          style={{ ...S.textInput, flex: 1 }}
                          type="text"
                          value={ex}
                          placeholder="Exercise name"
                          onChange={(e) =>
                            updateDraftExName(i, j, e.target.value)
                          }
                        />
                        <button
                          style={S.removeBtn}
                          onClick={() => removeDraftEx(i, j)}
                        >
                          🗑
                        </button>
                      </div>
                    ))}
                    <button style={S.addExBtn} onClick={() => addDraftEx(i)}>
                      + Add exercise
                    </button>
                  </div>
                )}
              </div>
            ))}
            <div
              style={{
                display: "flex",
                gap: "8px",
                marginTop: "16px",
                justifyContent: "flex-end",
              }}
            >
              <button style={S.btnGhost} onClick={() => setEditOpen(false)}>
                Cancel
              </button>
              <button style={S.btnPrimary} onClick={saveEdit}>
                Save all changes
              </button>
            </div>
          </div>
        </div>
      )}

      {toastVisible && <div style={S.toast}>{toast}</div>}
    </div>
  );
}
