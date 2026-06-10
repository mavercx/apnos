import { SCHEDULE } from "../data/schedule";
import { getLog, setLog, todayKey, getTodayScheduleIndex } from "../utils/storage";
import { getExerciseIllustration } from "../components/ExerciseIllustration";

export default function TodayTab({ log, onLogUpdate }) {
  const schedIdx = getTodayScheduleIndex();
  const today = SCHEDULE[schedIdx];
  const key = todayKey();
  const todayLog = log[key] || {};
  const checked = todayLog.exercises || [];
  const done = todayLog.done || false;

  const toggle = (id) => {
    const next = checked.includes(id)
      ? checked.filter((x) => x !== id)
      : [...checked, id];
    const newLog = { ...log, [key]: { ...todayLog, exercises: next } };
    setLog(newLog);
    onLogUpdate(newLog);
  };

  const markDone = () => {
    const newLog = {
      ...log,
      [key]: { ...todayLog, done: true, doneAt: new Date().toISOString() },
    };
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
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", marginBottom: 6 }}>
          {new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" })}
        </p>
        <h1 style={{ fontSize: 32, fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#fff", margin: 0, lineHeight: 1.1 }}>
          {today.focus}
        </h1>
        <p style={{ color: today.color, fontSize: 13, marginTop: 4, fontFamily: "'DM Mono', monospace" }}>
          {today.sub}
        </p>
      </div>

      {/* Done badge */}
      {done && (
        <div style={{ background: "rgba(78,205,196,0.1)", border: "1px solid rgba(78,205,196,0.3)", borderRadius: 12, padding: "12px 16px", marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 20 }}>✓</span>
          <span style={{ color: "#4ECDC4", fontSize: 13, fontFamily: "'DM Mono', monospace" }}>Sesi hari ini selesai</span>
        </div>
      )}

      {/* Rest day */}
      {today.rest && (
        <div style={{ background: "rgba(150,206,180,0.08)", border: "1px solid rgba(150,206,180,0.2)", borderRadius: 16, padding: 20, marginBottom: 20 }}>
          <p style={{ color: "#96CEB4", fontSize: 14, margin: 0, lineHeight: 1.6 }}>{today.restNote}</p>
          <div style={{ marginTop: 16 }}>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", marginBottom: 8 }}>Tips</p>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, margin: 0, lineHeight: 1.6 }}>
              Morning Vacuum: 5 set × 20 detik setelah bangun tidur untuk fleksibilitas diafragma.
            </p>
          </div>
        </div>
      )}

      {/* Apnea day */}
      {today.apnea && (
        <div style={{ background: "rgba(69,183,209,0.08)", border: "1px solid rgba(69,183,209,0.2)", borderRadius: 16, padding: 20, marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <span style={{ fontSize: 24 }}>◌</span>
            <div>
              <p style={{ color: "#45B7D1", fontSize: 14, fontWeight: 600, margin: 0 }}>
                {today.apnea === "co2" ? "CO₂ Table" : "O₂ Table"}
              </p>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, margin: 0 }}>{today.apneaNote}</p>
            </div>
          </div>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, margin: 0, fontFamily: "'DM Mono', monospace" }}>
            Buka tab Apnea untuk mulai timer →
          </p>
        </div>
      )}

      {/* Exercises */}
      {totalEx > 0 && (
        <>
          {today.circuitNote && (
            <div style={{ background: "rgba(78,205,196,0.06)", border: "1px solid rgba(78,205,196,0.15)", borderRadius: 10, padding: "10px 14px", marginBottom: 16 }}>
              <p style={{ color: "#4ECDC4", fontSize: 12, margin: 0, fontFamily: "'DM Mono', monospace" }}>{today.circuitNote}</p>
            </div>
          )}

          {/* Progress bar */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>Progress</span>
              <span style={{ color: "#4ECDC4", fontSize: 11, fontFamily: "'DM Mono', monospace" }}>{checkedCount}/{totalEx}</span>
            </div>
            <div style={{ height: 3, background: "rgba(255,255,255,0.08)", borderRadius: 2, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg,#4ECDC4,#45B7D1)", borderRadius: 2, transition: "width 0.4s ease" }} />
            </div>
          </div>

          {/* Exercise list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {today.exercises.map((ex) => {
              const isChecked = checked.includes(ex.id);
              return (
                <button key={ex.id} onClick={() => toggle(ex.id)} style={{ background: isChecked ? "rgba(78,205,196,0.1)" : "rgba(255,255,255,0.04)", border: `1px solid ${isChecked ? "rgba(78,205,196,0.4)" : "rgba(255,255,255,0.08)"}`, borderRadius: 14, padding: "12px 14px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", textAlign: "left", transition: "all 0.2s", width: "100%" }}>
                  <div style={{ width: 22, height: 22, borderRadius: "50%", border: `2px solid ${isChecked ? "#4ECDC4" : "rgba(255,255,255,0.2)"}`, background: isChecked ? "#4ECDC4" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.2s", color: "#081018", fontSize: 12, fontWeight: 700 }}>
                    {isChecked ? "✓" : ""}
                  </div>
                  {getExerciseIllustration(ex.id) && (
                    <div style={{ width: 56, height: 56, borderRadius: 10, background: "rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, opacity: isChecked ? 0.4 : 1, transition: "opacity 0.2s" }}>
                      {getExerciseIllustration(ex.id)}
                    </div>
                  )}
                  <div style={{ flex: 1 }}>
                    <p style={{ color: isChecked ? "rgba(255,255,255,0.5)" : "#fff", fontSize: 14, fontWeight: 600, margin: 0, textDecoration: isChecked ? "line-through" : "none", transition: "all 0.2s" }}>
                      {ex.name}
                    </p>
                    <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, margin: "3px 0 0", fontFamily: "'DM Mono', monospace" }}>
                      {ex.sets} set × {ex.reps} rep · {ex.tool}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {!done && checkedCount === totalEx && totalEx > 0 && (
            <button onClick={markDone} style={{ width: "100%", marginTop: 24, padding: "16px", background: "linear-gradient(135deg,#4ECDC4,#45B7D1)", border: "none", borderRadius: 14, cursor: "pointer", color: "#081018", fontSize: 15, fontWeight: 700, fontFamily: "'Syne', sans-serif", letterSpacing: "0.05em" }}>
              ✓ Selesaikan Sesi
            </button>
          )}
        </>
      )}

      {/* Daily tips */}
      <div style={{ marginTop: 28, padding: "16px", background: "rgba(255,255,255,0.03)", borderRadius: 14, border: "1px solid rgba(255,255,255,0.06)" }}>
        <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", marginBottom: 10 }}>Tips Harian</p>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, margin: 0, lineHeight: 1.7 }}>
          Morning Vacuum setiap bangun tidur (5 set × 20 det). Jaga hidrasi — dehidrasi ringan mempersulit equalize.
        </p>
      </div>
    </div>
  );
}
