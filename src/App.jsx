import { useState, useEffect } from "react";
import "./index.css";
import { getLog } from "./utils/storage";
import TodayTab from "./tabs/TodayTab";
import ScheduleTab from "./tabs/ScheduleTab";
import ApneaTab from "./tabs/ApneaTab";
import FrenzelTab from "./tabs/FrenzelTab";
import HistoryTab from "./tabs/HistoryTab";

const NAV_ITEMS = [
  { id: "today", icon: "◎", label: "Hari Ini" },
  { id: "schedule", icon: "▦", label: "Jadwal" },
  { id: "apnea", icon: "◌", label: "Apnea" },
  { id: "frenzel", icon: "◈", label: "Frenzel" },
  { id: "history", icon: "◷", label: "Histori" },
];

function BottomNav({ tab, setTab }) {
  return (
    <nav style={{
      position: "fixed", bottom: 0, left: 0, right: 0,
      background: "rgba(8,16,24,0.97)", backdropFilter: "blur(20px)",
      borderTop: "1px solid rgba(78,205,196,0.15)",
      display: "flex", zIndex: 100, maxWidth: 480, margin: "0 auto", paddingBottom: "env(safe-area-inset-bottom, 8px)",
    }}>
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => setTab(item.id)}
          style={{
            flex: 1, padding: "12px 0 10px", background: "none", border: "none",
            cursor: "pointer", display: "flex", flexDirection: "column",
            alignItems: "center", gap: 3,
            color: tab === item.id ? "#4ECDC4" : "rgba(255,255,255,0.35)",
            transition: "color 0.2s",
          }}
        >
          <span style={{ fontSize: 18, lineHeight: 1 }}>{item.icon}</span>
          <span style={{ fontSize: 9, letterSpacing: "0.08em", fontFamily: "'DM Mono', monospace", textTransform: "uppercase" }}>
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  );
}

export default function App() {
  const [tab, setTab] = useState("today");
  const [log, setLog] = useState(getLog);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
      setShowBanner(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === "accepted") setShowBanner(false);
    setInstallPrompt(null);
  };

  return (
    <div style={{
      maxWidth: 480, margin: "0 auto", minHeight: "100vh",
      background: "linear-gradient(160deg, #081018 0%, #060e14 60%, #07121a 100%)",
      color: "#fff", fontFamily: "'DM Mono', monospace", position: "relative",
    }}>
      {/* Ambient glow */}
      <div style={{
        position: "fixed", top: -100, left: "50%", transform: "translateX(-50%)",
        width: 300, height: 300, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(78,205,196,0.06) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0,
      }} />

      {/* Logo bar */}
      <div style={{ padding: "16px 20px 0", display: "flex", alignItems: "center", gap: 8, position: "relative", zIndex: 1 }}>
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#4ECDC4,#45B7D1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "#081018", fontSize: 13, fontWeight: 800 }}>◉</span>
        </div>
        <span style={{ color: "#fff", fontSize: 16, fontFamily: "'Syne', sans-serif", fontWeight: 800, letterSpacing: "0.05em" }}>APNOS</span>
      </div>

      {/* Install banner */}
      {showBanner && (
        <div style={{
          position: "relative", zIndex: 10,
          margin: "12px 20px 0",
          background: "rgba(78,205,196,0.08)",
          border: "1px solid rgba(78,205,196,0.25)",
          borderRadius: 14, padding: "12px 14px",
          display: "flex", alignItems: "center", gap: 12,
        }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: "linear-gradient(135deg,#4ECDC4,#45B7D1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ color: "#060e14", fontSize: 16 }}>◉</span>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ color: "#fff", fontSize: 12, fontWeight: 600, margin: 0 }}>Install Apnos</p>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, margin: "2px 0 0", fontFamily: "'DM Mono', monospace" }}>Akses offline, tambah ke homescreen</p>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <button onClick={() => setShowBanner(false)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.3)", cursor: "pointer", fontSize: 16, padding: "4px 6px" }}>✕</button>
            <button onClick={handleInstall} style={{ background: "linear-gradient(135deg,#4ECDC4,#45B7D1)", border: "none", borderRadius: 8, padding: "6px 12px", color: "#060e14", fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Mono', monospace" }}>
              Install
            </button>
          </div>
        </div>
      )}

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1 }}>
        {tab === "today" && <TodayTab log={log} onLogUpdate={setLog} />}
        {tab === "schedule" && <ScheduleTab log={log} />}
        {tab === "apnea" && <ApneaTab />}
        {tab === "frenzel" && <FrenzelTab />}
        {tab === "history" && <HistoryTab log={log} />}
      </div>

      <BottomNav tab={tab} setTab={setTab} />
    </div>
  );
}
