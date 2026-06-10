import { useState } from "react";
import { SCHEDULE } from "../data/schedule";
import { getTodayScheduleIndex, getDateKeyForIndex } from "../utils/storage";
import { getExerciseIllustration } from "../components/ExerciseIllustration";

export default function ScheduleTab({ log }) {
  const [selected, setSelected] = useState(null);
  const todayIdx = getTodayScheduleIndex();

  return (
    <div style={{ padding: "24px 20px 100px" }}>
      <h2 style={{ fontSize: 24, fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#fff", marginBottom: 6 }}>Jadwal Mingguan</h2>
      <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, marginBottom: 24, fontFamily: "'DM Mono', monospace" }}>Tap hari untuk detail latihan</p>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {SCHEDULE.map((s, i) => {
          const key = getDateKeyForIndex(i);
          const isDone = log[key]?.done;
          const isToday = i === todayIdx;
          const isOpen = selected === i;

          return (
            <div key={i}>
              <button
                onClick={() => setSelected(isOpen ? null : i)}
                style={{ width: "100%", background: isToday ? "rgba(78,205,196,0.08)" : "rgba(255,255,255,0.03)", border: `1px solid ${isToday ? "rgba(78,205,196,0.3)" : "rgba(255,255,255,0.07)"}`, borderRadius: isOpen ? "14px 14px 0 0" : 14, padding: "14px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, textAlign: "left" }}
              >
                <div style={{ width: 40, height: 40, borderRadius: 10, background: `${s.color}18`, border: `1px solid ${s.color}40`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ color: s.color, fontSize: 11, fontWeight: 700, fontFamily: "'DM Mono', monospace" }}>{s.day}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ color: "#fff", fontSize: 14, fontWeight: 600, margin: 0 }}>{s.focus}</p>
                  <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, margin: "2px 0 0", fontFamily: "'DM Mono', monospace" }}>{s.sub}</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {isToday && (
                    <span style={{ background: "#4ECDC4", color: "#081018", fontSize: 9, fontWeight: 700, padding: "2px 7px", borderRadius: 20, fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em" }}>
                      HARI INI
                    </span>
                  )}
                  {isDone && <span style={{ color: "#4ECDC4", fontSize: 16 }}>✓</span>}
                  <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 14, display: "inline-block", transition: "transform 0.2s", transform: isOpen ? "rotate(180deg)" : "none" }}>▾</span>
                </div>
              </button>

              {isOpen && (
                <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderTop: "none", borderRadius: "0 0 14px 14px", padding: "16px" }}>
                  {s.rest && <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, margin: 0, lineHeight: 1.7 }}>{s.restNote}</p>}

                  {s.apneaNote && (
                    <div>
                      <p style={{ color: "#45B7D1", fontSize: 13, fontWeight: 600, margin: "0 0 6px" }}>
                        {s.apnea === "co2" ? "CO₂ Table" : "O₂ Table"}
                      </p>
                      <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, margin: 0, lineHeight: 1.7 }}>{s.apneaNote}</p>
                    </div>
                  )}

                  {s.circuitNote && (
                    <p style={{ color: "#4ECDC4", fontSize: 12, margin: "0 0 12px", fontFamily: "'DM Mono', monospace" }}>{s.circuitNote}</p>
                  )}

                  {s.exercises.length > 0 && (
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {s.exercises.map((ex, j) => (
                        <div key={ex.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "rgba(255,255,255,0.03)", borderRadius: 10 }}>
                          <span style={{ color: "rgba(78,205,196,0.5)", fontSize: 11, fontFamily: "'DM Mono', monospace", minWidth: 18, paddingTop: 1 }}>{j + 1}.</span>
                          {getExerciseIllustration(ex.id) && (
                            <div style={{ width: 48, height: 48, borderRadius: 8, background: "rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                              <div style={{ transform: "scale(0.85)", transformOrigin: "center" }}>
                                {getExerciseIllustration(ex.id)}
                              </div>
                            </div>
                          )}
                          <div>
                            <p style={{ color: "#fff", fontSize: 13, fontWeight: 600, margin: 0 }}>{ex.name}</p>
                            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, margin: "3px 0 0", fontFamily: "'DM Mono', monospace" }}>
                              {ex.sets}×{ex.reps} · {ex.tool}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
