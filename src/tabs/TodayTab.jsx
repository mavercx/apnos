import { SCHEDULE } from "../data/schedule";
import { getLog, setLog, todayKey, getTodayScheduleIndex } from "../utils/storage";

const ACCENT = "#4ECDC4";
const BLUE = "#45B7D1";

export default function TodayTab({ log, onLogUpdate }) {
  const schedIdx = getTodayScheduleIndex();
  const today = SCHEDULE[schedIdx];
  const key = todayKey();
  const todayLog = log[key] || {};
  const checked = todayLog.exercises || [];
  const done = todayLog.done || false;

  const toggle = (id) => {
    const next = checked.includes(id) ? checked.filter((x) => x !== id) : [...checked, id];
    const newLog = { ...log, [key]: { ...todayLog, exercises: next } };
    setLog(newLog);
    onLogUpdate(newLog);
  };

  const markDone = () => {
    const newLog = { ...log, [key]: { ...todayLog, done: true, doneAt: new Date().toISOString() } };
    setLog(newLog);
    onLogUpdate(newLog);
  };

  const totalEx = today.exercises.length;
  const checkedCount = today.exercises.filter((e) => checked.includes(e.id)).length;
  const progress = totalEx > 0 ? (checkedCount / totalEx) * 100 : 0;

  return (
    <div style={{ padding: "24px 20px 100px" }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", marginBottom: 6 }}>
          {new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" })}
        </p>
        <h1 style={{ fontSize: 36, fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#fff", margin: "0 0 6px", lineHeight: 1.05 }}>
          {today.focus}
        </h1>
        <span style={{
          display: "inline-block",
          background: today.apnea ? "rgba(69,183,209,0.12)" : "rgba(78,205,196,0.12)",
          border: `1px solid ${today.apnea ? "rgba(69,183,209,0.25)" : "rgba(78,205,196,0.25)"}`,
          color: today.apnea ? BLUE : ACCENT,
          fontSize: 10, letterSpacing: "0.1em", padding: "3px 10px", borderRadius: 20,
          fontFamily: "'DM Mono', monospace",
        }}>
          {today.sub.toUpperCase()}
        </span>
      </div>

      {/* Done badge */}
      {done && (
        <div style={{ background: "rgba(78,205,196,0.08)", border: "1px solid rgba(78,205,196,0.25)", borderRadius: 12, padding: "12px 16px", marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 18, color: ACCENT }}>✓</span>
          <span style={{ color: ACCENT, fontSize: 13, fontFamily: "'DM Mono', monospace" }}>Sesi hari ini selesai</span>
        </div>
      )}

      {/* Rest day */}
      {today.rest && (
        <div style={{ background: "rgba(150,206,180,0.06)", border: "1px solid rgba(150,206,180,0.18)", borderRadius: 16, padding: 20, marginBottom: 20 }}>
          <p style={{ color: "#96CEB4", fontSize: 13, margin: 0, lineHeight: 1.7 }}>{today.restNote}</p>
        </div>
      )}

      {/* Apnea day */}
      {today.apnea && (
        <div style={{ background: "rgba(69,183,209,0.06)", border: "1px solid rgba(69,183,209,0.18)", borderRadius: 16, padding: 18, marginBottom: 14 }}>
          <p style={{ color: BLUE, fontSize: 13, fontWeight: 600, margin: "0 0 6px" }}>
            {today.apnea === "co2" ? "CO₂ Table" : "O₂ Table"}
          </p>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, margin: 0, lineHeight: 1.7 }}>{today.apneaNote}</p>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, margin: "10px 0 0", fontFamily: "'DM Mono', monospace" }}>
            Buka tab Apnea untuk mulai timer →
          </p>
        </div>
      )}

      {/* Frenzel note */}
      {today.frenzelNote && (
        <div style={{ background: "rgba(78,205,196,0.05)", border: "1px solid rgba(78,205,196,0.15)", borderRadius: 12, padding: "12px 14px", marginBottom: 20 }}>
          <p style={{ color: ACCENT, fontSize: 12, margin: 0, lineHeight: 1.6, fontFamily: "'DM Mono', monospace" }}>
            ◈ {today.frenzelNote}
          </p>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, margin: "8px 0 0", fontFamily: "'DM Mono', monospace" }}>
            Buka tab Frenzel untuk mulai drill →
          </p>
        </div>
      )}

      {/* Exercises */}
      {totalEx > 0 && (
        <>
          {today.circuitNote && (
            <div style={{ background: "rgba(78,205,196,0.05)", border: "1px solid rgba(78,205,196,0.15)", borderRadius: 10, padding: "10px 14px", marginBottom: 16 }}>
              <p style={{ color: ACCENT, fontSize: 12, margin: 0, fontFamily: "'DM Mono', monospace" }}>{today.circuitNote}</p>
            </div>
          )}

          {/* Progress */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
              <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>Progress</span>
              <span style={{ color: ACCENT, fontSize: 11, fontFamily: "'DM Mono', monospace" }}>{checkedCount}/{totalEx}</span>
            </div>
            <div style={{ height: 2, background: "rgba(255,255,255,0.07)", borderRadius: 1, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${progress}%`, background: `linear-gradient(90deg,${ACCENT},${BLUE})`, borderRadius: 1, transition: "width 0.4s ease" }} />
            </div>
          </div>

          {/* Exercise list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {today.exercises.map((ex) => {
              const isChecked = checked.includes(ex.id);
              return (
                <button key={ex.id} onClick={() => toggle(ex.id)} style={{
                  background: isChecked ? "rgba(78,205,196,0.07)" : "rgba(255,255,255,0.03)",
                  border: `1px solid ${isChecked ? "rgba(78,205,196,0.3)" : "rgba(255,255,255,0.07)"}`,
                  borderRadius: 12, padding: "13px 14px",
                  display: "flex", alignItems: "center", gap: 13,
                  cursor: "pointer", textAlign: "left", transition: "all 0.2s", width: "100%",
                }}>
                  <div style={{
                    width: 20, height: 20, borderRadius: "50%", flexShrink: 0,
                    border: `1.5px solid ${isChecked ? ACCENT : "rgba(255,255,255,0.2)"}`,
                    background: isChecked ? ACCENT : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.2s",
                  }}>
                    {isChecked && (
                      <svg width="9" height="7" viewBox="0 0 9 7">
                        <polyline points="1,3.5 3.5,6 8,1" fill="none" stroke="#081018" strokeWidth="1.8" strokeLinecap="round"/>
                      </svg>
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ color: isChecked ? "rgba(255,255,255,0.35)" : "#fff", fontSize: 13, fontWeight: 600, margin: 0, textDecoration: isChecked ? "line-through" : "none", transition: "all 0.2s" }}>
                      {ex.name}
                    </p>
                    <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, margin: "3px 0 0", fontFamily: "'DM Mono', monospace" }}>
                      {ex.sets} set × {ex.reps} · {ex.tool}{ex.note ? ` · ${ex.note}` : ""}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {!done && checkedCount === totalEx && totalEx > 0 && (
            <button onClick={markDone} style={{
              width: "100%", marginTop: 20, padding: "15px",
              background: `linear-gradient(135deg,${ACCENT},${BLUE})`,
              border: "none", borderRadius: 14, cursor: "pointer",
              color: "#081018", fontSize: 13, fontWeight: 700,
              fontFamily: "'Syne', sans-serif", letterSpacing: "0.08em",
            }}>
              ✓ SELESAIKAN SESI
            </button>
          )}
        </>
      )}

      {/* Tips */}
      <div style={{ marginTop: 28, padding: "14px 16px", background: "rgba(255,255,255,0.02)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.05)" }}>
        <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", marginBottom: 8 }}>Tips Harian</p>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, margin: 0, lineHeight: 1.7 }}>
          Morning Vacuum setiap bangun tidur (5 set × 20 det). Jaga hidrasi — dehidrasi ringan mempersulit equalize.
        </p>
      </div>
    </div>
  );
}
