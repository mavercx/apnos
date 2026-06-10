import { useState, useEffect } from "react";
import { FRENZEL_STEPS } from "../data/schedule";
import { fmt } from "../utils/storage";
import { getFrenzelIllustration } from "../components/ExerciseIllustration";

export default function FrenzelTab() {
  const [activeStep, setActiveStep] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!running || activeStep === null) return;
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setDone(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running, activeStep]);

  const startStep = (idx) => {
    setActiveStep(idx);
    setTimeLeft(FRENZEL_STEPS[idx].duration);
    setRunning(true);
    setDone(false);
  };

  const reset = () => {
    setRunning(false);
    setActiveStep(null);
    setTimeLeft(0);
    setDone(false);
  };

  const step = activeStep !== null ? FRENZEL_STEPS[activeStep] : null;

  return (
    <div style={{ padding: "24px 20px 100px" }}>
      <h2 style={{ fontSize: 24, fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#fff", marginBottom: 4 }}>Frenzel Drill</h2>
      <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, marginBottom: 24, fontFamily: "'DM Mono', monospace" }}>10–15 menit · Lakukan setiap hari</p>

      {/* Active timer */}
      {step && (
        <div style={{ background: "rgba(78,205,196,0.06)", border: "1px solid rgba(78,205,196,0.2)", borderRadius: 16, padding: 20, marginBottom: 24 }}>
          <p style={{ color: "#4ECDC4", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", marginBottom: 6 }}>
            Step {activeStep + 1} / {FRENZEL_STEPS.length}
          </p>
          <h3 style={{ color: "#fff", fontSize: 20, fontFamily: "'Syne', sans-serif", fontWeight: 700, margin: "0 0 12px" }}>{step.title}</h3>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, margin: "0 0 20px", lineHeight: 1.7 }}>{step.desc}</p>

          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <div style={{ fontSize: 56, fontFamily: "'Syne', sans-serif", fontWeight: 800, color: done ? "#4ECDC4" : "#fff" }}>
              {done ? "✓" : fmt(timeLeft)}
            </div>
            {!done && (
              <div style={{ marginTop: 12, height: 2, background: "rgba(255,255,255,0.08)", borderRadius: 1, overflow: "hidden" }}>
                <div style={{ height: "100%", background: "#4ECDC4", width: `${(timeLeft / step.duration) * 100}%`, transition: "width 1s linear" }} />
              </div>
            )}
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            {running ? (
              <button onClick={() => setRunning(false)} style={{ flex: 1, padding: 12, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, cursor: "pointer", color: "#fff", fontSize: 13, fontWeight: 600 }}>
                Pause
              </button>
            ) : (
              !done && (
                <button onClick={() => setRunning(true)} style={{ flex: 1, padding: 12, background: "linear-gradient(135deg,#4ECDC4,#45B7D1)", border: "none", borderRadius: 12, cursor: "pointer", color: "#081018", fontSize: 13, fontWeight: 700 }}>
                  Resume
                </button>
              )
            )}
            {done && activeStep < FRENZEL_STEPS.length - 1 && (
              <button onClick={() => startStep(activeStep + 1)} style={{ flex: 1, padding: 12, background: "linear-gradient(135deg,#4ECDC4,#45B7D1)", border: "none", borderRadius: 12, cursor: "pointer", color: "#081018", fontSize: 13, fontWeight: 700 }}>
                Step Berikutnya →
              </button>
            )}
            {done && activeStep === FRENZEL_STEPS.length - 1 && (
              <div style={{ flex: 1, padding: 12, background: "rgba(78,205,196,0.1)", border: "1px solid rgba(78,205,196,0.3)", borderRadius: 12, textAlign: "center", color: "#4ECDC4", fontSize: 13, fontWeight: 700 }}>
                Semua Selesai 🎉
              </div>
            )}
            <button onClick={reset} style={{ padding: "12px 16px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, cursor: "pointer", color: "rgba(255,255,255,0.4)", fontSize: 13 }}>
              Reset
            </button>
          </div>
        </div>
      )}

      {/* Step list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {FRENZEL_STEPS.map((s, i) => (
          <div key={s.id} style={{ background: activeStep === i ? "rgba(78,205,196,0.06)" : "rgba(255,255,255,0.03)", border: `1px solid ${activeStep === i ? "rgba(78,205,196,0.25)" : "rgba(255,255,255,0.07)"}`, borderRadius: 14, padding: "16px" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {getFrenzelIllustration(s.id) ? (
                  <div style={{ width: 56, height: 56, borderRadius: 10, background: "rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {getFrenzelIllustration(s.id)}
                  </div>
                ) : (
                  <span style={{ color: "#4ECDC4", fontSize: 20 }}>{s.icon}</span>
                )}
                <div>
                  <p style={{ color: "#fff", fontSize: 14, fontWeight: 600, margin: 0 }}>{s.title}</p>
                  <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, margin: "2px 0 0", fontFamily: "'DM Mono', monospace" }}>{fmt(s.duration)}</p>
                </div>
              </div>
              <button onClick={() => startStep(i)} style={{ padding: "6px 14px", background: "rgba(78,205,196,0.1)", border: "1px solid rgba(78,205,196,0.25)", borderRadius: 8, cursor: "pointer", color: "#4ECDC4", fontSize: 11, fontFamily: "'DM Mono', monospace", fontWeight: 600 }}>
                Mulai
              </button>
            </div>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, margin: 0, lineHeight: 1.7 }}>{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Kunci sukses */}
      <div style={{ marginTop: 24, padding: 16, background: "rgba(255,150,100,0.06)", border: "1px solid rgba(255,150,100,0.15)", borderRadius: 14 }}>
        <p style={{ color: "rgba(255,150,100,0.8)", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", marginBottom: 8 }}>Kunci Sukses</p>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, margin: 0, lineHeight: 1.7 }}>
          Jika perut ikut bergerak saat Dry Frenzel = masih Valsalva (penyebab stuck di 7m). Ulangi sampai perut rileks dan hanya lidah yang bekerja.
        </p>
      </div>
    </div>
  );
}
