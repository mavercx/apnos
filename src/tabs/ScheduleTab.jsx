import { useState } from "react";
import { SCHEDULE, WARMUP, COOLDOWN } from "../data/schedule";
import { getTodayScheduleIndex, getDateKeyForIndex } from "../utils/storage";

const ACCENT = "#4ECDC4";
const BLUE = "#45B7D1";

function DrillSection({ title, icon, items, accentColor }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ marginTop: 12 }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", background: "none", border: "none", cursor: "pointer",
        display: "flex", alignItems: "center", gap: 8, padding: "8px 0", textAlign: "left",
      }}>
        <span style={{ color: accentColor, fontSize: 13 }}>{icon}</span>
        <span style={{ color: accentColor, fontSize: 12, fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em", flex: 1 }}>{title}</span>
        <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 13, transform: open ? "rotate(180deg)" : "none", display: "inline-block", transition: "transform 0.2s" }}>▾</span>
      </button>
      {open && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingBottom: 4 }}>
          {items.map((item) => (
            <div key={item.id} style={{
              padding: "11px 13px",
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 10,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
                <span style={{ color: "#fff", fontSize: 12, fontWeight: 600 }}>{item.name}</span>
                <span style={{ color: accentColor, fontSize: 10, fontFamily: "'DM Mono', monospace" }}>{item.reps}</span>
              </div>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, margin: 0, lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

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
          const color = s.apnea ? BLUE : s.color;

          return (
            <div key={i}>
              <button onClick={() => setSelected(isOpen ? null : i)} style={{
                width: "100%",
                background: isToday ? "rgba(78,205,196,0.06)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${isToday ? "rgba(78,205,196,0.25)" : "rgba(255,255,255,0.07)"}`,
                borderRadius: isOpen ? "14px 14px 0 0" : 14,
                padding: "14px 16px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 14, textAlign: "left",
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: `${color}15`,
                  border: `1px solid ${color}35`,
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}>
                  <span style={{ color: color, fontSize: 11, fontWeight: 700, fontFamily: "'DM Mono', monospace" }}>{s.day}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ color: "#fff", fontSize: 14, fontWeight: 600, margin: 0 }}>{s.focus}</p>
                  <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, margin: "2px 0 0", fontFamily: "'DM Mono', monospace" }}>{s.sub}</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {isToday && (
                    <span style={{ background: ACCENT, color: "#081018", fontSize: 9, fontWeight: 700, padding: "2px 7px", borderRadius: 20, fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em" }}>
                      HARI INI
                    </span>
                  )}
                  {isDone && <span style={{ color: ACCENT, fontSize: 16 }}>✓</span>}
                  <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 14, display: "inline-block", transition: "transform 0.2s", transform: isOpen ? "rotate(180deg)" : "none" }}>▾</span>
                </div>
              </button>

              {isOpen && (
                <div style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderTop: "none", borderRadius: "0 0 14px 14px", padding: "16px",
                }}>
                  {/* Rest day */}
                  {s.rest && (
                    <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, margin: 0, lineHeight: 1.7 }}>{s.restNote}</p>
                  )}

                  {/* Apnea day */}
                  {s.apnea && (
                    <div style={{ marginBottom: s.frenzelNote ? 12 : 0 }}>
                      <p style={{ color: BLUE, fontSize: 13, fontWeight: 600, margin: "0 0 4px" }}>
                        {s.apnea === "co2" ? "CO₂ Table" : "O₂ Table"}
                      </p>
                      <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, margin: 0, lineHeight: 1.7 }}>{s.apneaNote}</p>
                    </div>
                  )}

                  {/* Frenzel note */}
                  {s.frenzelNote && (
                    <div style={{
                      marginTop: 10, padding: "10px 12px",
                      background: "rgba(78,205,196,0.05)", border: "1px solid rgba(78,205,196,0.15)", borderRadius: 10,
                    }}>
                      <p style={{ color: ACCENT, fontSize: 12, margin: 0, lineHeight: 1.6, fontFamily: "'DM Mono', monospace" }}>
                        ◈ {s.frenzelNote}
                      </p>
                    </div>
                  )}

                  {/* Circuit note */}
                  {s.circuitNote && (
                    <div style={{ marginBottom: 12, padding: "8px 12px", background: "rgba(78,205,196,0.05)", border: "1px solid rgba(78,205,196,0.15)", borderRadius: 10 }}>
                      <p style={{ color: ACCENT, fontSize: 11, margin: 0, fontFamily: "'DM Mono', monospace" }}>{s.circuitNote}</p>
                    </div>
                  )}

                  {/* Warm Up — hanya untuk hari strength, tampil PERTAMA */}
                  {s.hasWarmup && (
                    <div style={{ marginBottom: 12 }}>
                      <DrillSection title="WARM UP" icon="▲" items={WARMUP} accentColor="rgba(255,180,80,0.8)" />
                    </div>
                  )}

                  {/* Divider */}
                  {s.hasWarmup && s.exercises.length > 0 && (
                    <div style={{ height: 1, background: "rgba(255,255,255,0.06)", marginBottom: 12 }} />
                  )}

                  {/* Exercise list — TENGAH */}
                  {s.exercises.length > 0 && (
                    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                      {s.exercises.map((ex, j) => (
                        <div key={ex.id} style={{
                          display: "flex", alignItems: "flex-start", gap: 10,
                          padding: "10px 12px", background: "rgba(255,255,255,0.03)", borderRadius: 10,
                        }}>
                          <span style={{ color: `${ACCENT}60`, fontSize: 11, fontFamily: "'DM Mono', monospace", minWidth: 18, paddingTop: 1 }}>{j + 1}.</span>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                              <p style={{ color: "#fff", fontSize: 13, fontWeight: 600, margin: 0 }}>{ex.name}</p>
                              <span style={{ color: ACCENT, fontSize: 10, fontFamily: "'DM Mono', monospace" }}>
                                {ex.sets}×{ex.reps}
                              </span>
                            </div>
                            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, margin: "3px 0 0", fontFamily: "'DM Mono', monospace" }}>
                              {ex.tool}{ex.note ? ` · ${ex.note}` : ""}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Cool Down — TERAKHIR */}
                  {s.hasCooldown && (
                    <div style={{ marginTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 12 }}>
                      <DrillSection title="COOL DOWN" icon="▼" items={COOLDOWN} accentColor="rgba(150,206,180,0.8)" />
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
