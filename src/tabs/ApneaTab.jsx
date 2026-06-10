import { useState, useEffect, useCallback } from "react";
import { fmt } from "../utils/storage";

export default function ApneaTab() {
  const [mode, setMode] = useState("co2");
  const [holdTime, setHoldTime] = useState(120);
  const [restTime, setRestTime] = useState(120);
  const [cycles, setCycles] = useState(8);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState("idle"); // idle | hold | rest | done
  const [currentCycle, setCurrentCycle] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [table, setTable] = useState([]);

  const buildTable = useCallback(() => {
    const rows = [];
    for (let i = 0; i < cycles; i++) {
      if (mode === "co2") {
        const rest = Math.max(15, restTime - i * 15);
        rows.push({ hold: holdTime, rest: i < cycles - 1 ? rest : 0 });
      } else {
        const hold = holdTime + i * 15;
        rows.push({ hold, rest: i < cycles - 1 ? restTime : 0 });
      }
    }
    return rows;
  }, [mode, holdTime, restTime, cycles]);

  useEffect(() => {
    setTable(buildTable());
  }, [buildTable]);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase((p) => {
            if (p === "hold") {
              if (table[currentCycle]?.rest > 0) {
                setTimeLeft(table[currentCycle].rest);
                return "rest";
              } else {
                setRunning(false);
                return "done";
              }
            } else if (p === "rest") {
              const nc = currentCycle + 1;
              setCurrentCycle(nc);
              if (nc < table.length) {
                setTimeLeft(table[nc].hold);
                return "hold";
              } else {
                setRunning(false);
                return "done";
              }
            }
            return p;
          });
          return prev;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running, currentCycle, table]);

  const start = () => {
    const t = buildTable();
    setTable(t);
    setCurrentCycle(0);
    setPhase("hold");
    setTimeLeft(t[0].hold);
    setRunning(true);
  };

  const reset = () => {
    setRunning(false);
    setPhase("idle");
    setCurrentCycle(0);
    setTimeLeft(0);
  };

  const phaseColor = phase === "hold" ? "#4ECDC4" : phase === "rest" ? "#45B7D1" : "#96CEB4";
  const phaseLabel = phase === "hold" ? "TAHAN NAPAS" : phase === "rest" ? "ISTIRAHAT" : phase === "done" ? "SELESAI" : "";

  const currentHold = table[currentCycle]?.hold || 1;
  const currentRest = table[currentCycle]?.rest || 1;
  const barWidth =
    phase === "hold"
      ? (timeLeft / currentHold) * 100
      : phase === "rest"
      ? (timeLeft / currentRest) * 100
      : 0;

  return (
    <div style={{ padding: "24px 20px 100px" }}>
      <h2 style={{ fontSize: 24, fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#fff", marginBottom: 6 }}>Apnea Timer</h2>

      {/* Mode toggle */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24, background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: 4 }}>
        {["co2", "o2"].map((m) => (
          <button
            key={m}
            onClick={() => { setMode(m); reset(); }}
            style={{ flex: 1, padding: "10px", border: mode === m ? "1px solid rgba(78,205,196,0.3)" : "1px solid transparent", borderRadius: 9, cursor: "pointer", background: mode === m ? "rgba(78,205,196,0.15)" : "transparent", color: mode === m ? "#4ECDC4" : "rgba(255,255,255,0.35)", fontSize: 13, fontWeight: 600, fontFamily: "'DM Mono', monospace", transition: "all 0.2s" }}
          >
            {m === "co2" ? "CO₂ Table" : "O₂ Table"}
          </button>
        ))}
      </div>

      {/* Settings */}
      {phase === "idle" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
          {[
            { label: mode === "co2" ? "Tahan Napas (detik)" : "Tahan Napas Awal (detik)", val: holdTime, set: setHoldTime, min: 15, max: 300, step: 15 },
            { label: mode === "co2" ? "Istirahat Awal (detik)" : "Istirahat (detik)", val: restTime, set: setRestTime, min: 15, max: 300, step: 15 },
            { label: "Jumlah Siklus", val: cycles, set: setCycles, min: 2, max: 12, step: 1 },
          ].map(({ label, val, set, min, max, step }) => (
            <div key={label} style={{ background: "rgba(255,255,255,0.03)", borderRadius: 12, padding: "12px 16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontFamily: "'DM Mono', monospace" }}>{label}</span>
                <span style={{ color: "#4ECDC4", fontSize: 14, fontFamily: "'DM Mono', monospace", fontWeight: 700 }}>
                  {label.includes("Siklus") ? val : fmt(val)}
                </span>
              </div>
              <input type="range" min={min} max={max} step={step} value={val} onChange={(e) => set(Number(e.target.value))} style={{ width: "100%" }} />
            </div>
          ))}
        </div>
      )}

      {/* Timer display */}
      {phase !== "idle" && (
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <p style={{ color: phaseColor, fontSize: 11, letterSpacing: "0.2em", fontFamily: "'DM Mono', monospace", marginBottom: 8 }}>
            {phaseLabel} {phase !== "done" && `— Siklus ${currentCycle + 1}/${cycles}`}
          </p>
          <div style={{ fontSize: 72, fontFamily: "'Syne', sans-serif", fontWeight: 800, color: phase === "done" ? "#4ECDC4" : "#fff", lineHeight: 1, textShadow: `0 0 40px ${phaseColor}40` }}>
            {phase === "done" ? "✓" : fmt(timeLeft)}
          </div>
          {phase !== "done" && (
            <div style={{ marginTop: 16, height: 3, background: "rgba(255,255,255,0.08)", borderRadius: 2, overflow: "hidden" }}>
              <div style={{ height: "100%", borderRadius: 2, background: `linear-gradient(90deg,${phaseColor},${phaseColor}80)`, width: `${barWidth}%`, transition: "width 1s linear" }} />
            </div>
          )}
        </div>
      )}

      {/* Table preview */}
      {phase === "idle" && (
        <div style={{ marginBottom: 24 }}>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", marginBottom: 10 }}>Preview Table</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 4, maxHeight: 200, overflowY: "auto" }}>
            {buildTable().map((row, i) => (
              <div key={i} style={{ display: "flex", gap: 8, fontSize: 11, fontFamily: "'DM Mono', monospace", padding: "6px 10px", background: "rgba(255,255,255,0.02)", borderRadius: 8 }}>
                <span style={{ color: "rgba(255,255,255,0.3)", minWidth: 20 }}>{i + 1}.</span>
                <span style={{ color: "#4ECDC4" }}>Hold {fmt(row.hold)}</span>
                {row.rest > 0 && <span style={{ color: "rgba(255,255,255,0.3)" }}>·</span>}
                {row.rest > 0 && <span style={{ color: "#45B7D1" }}>Rest {fmt(row.rest)}</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Controls */}
      <div style={{ display: "flex", gap: 10 }}>
        {phase === "idle" && (
          <button onClick={start} style={{ flex: 1, padding: 16, background: "linear-gradient(135deg,#4ECDC4,#45B7D1)", border: "none", borderRadius: 14, cursor: "pointer", color: "#081018", fontSize: 15, fontWeight: 700, fontFamily: "'Syne', sans-serif" }}>
            Mulai
          </button>
        )}
        {running && (
          <button onClick={() => setRunning(false)} style={{ flex: 1, padding: 16, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 14, cursor: "pointer", color: "#fff", fontSize: 15, fontWeight: 700, fontFamily: "'Syne', sans-serif" }}>
            Pause
          </button>
        )}
        {!running && phase !== "idle" && phase !== "done" && (
          <button onClick={() => setRunning(true)} style={{ flex: 1, padding: 16, background: "linear-gradient(135deg,#4ECDC4,#45B7D1)", border: "none", borderRadius: 14, cursor: "pointer", color: "#081018", fontSize: 15, fontWeight: 700, fontFamily: "'Syne', sans-serif" }}>
            Resume
          </button>
        )}
        {phase !== "idle" && (
          <button onClick={reset} style={{ padding: "16px 20px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, cursor: "pointer", color: "rgba(255,255,255,0.4)", fontSize: 14 }}>
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
