import { useState } from "react";
import { SCHEDULE } from "../data/schedule";
import {
  calcStreak,
  getDaysInMonth,
  dayColor,
  dateKey,
  getScheduleIndexForDate,
  isDayDone,
} from "../utils/storage";

const MONTH_NAMES = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Ags","Sep","Okt","Nov","Des"];
const DAY_LABELS = ["Sen","Sel","Rab","Kam","Jum","Sab","Min"];

function MiniCalendar({ year, month, log }) {
  const days = getDaysInMonth(year, month);
  const today = dateKey(new Date());

  // Pad start: what day of week does the 1st fall on? (Mon=0)
  const firstDate = new Date(year, month, 1);
  const firstDow = (firstDate.getDay() + 6) % 7; // Mon=0..Sun=6
  const padded = [...Array(firstDow).fill(null), ...days];

  return (
    <div>
      {/* Day labels */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", marginBottom: 6 }}>
        {DAY_LABELS.map((d) => (
          <div key={d} style={{ textAlign: "center", color: "rgba(255,255,255,0.25)", fontSize: 10, fontFamily: "'DM Mono', monospace", padding: "4px 0" }}>
            {d}
          </div>
        ))}
      </div>
      {/* Day cells */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 3 }}>
        {padded.map((day, i) => {
          if (!day) return <div key={`pad-${i}`} />;
          const isToday = day === today;
          const isFuture = day > today;
          const color = isFuture ? null : dayColor(log, day);
          const done = !isFuture && isDayDone(log, day);

          return (
            <div key={day} style={{
              aspectRatio: "1",
              borderRadius: 6,
              background: color ? `${color}30` : "rgba(255,255,255,0.03)",
              border: isToday
                ? "1.5px solid #4ECDC4"
                : color
                ? `1px solid ${color}60`
                : "1px solid transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}>
              <span style={{
                fontSize: 10,
                fontFamily: "'DM Mono', monospace",
                color: color ? color : isFuture ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.4)",
              }}>
                {parseInt(day.split("-")[2])}
              </span>
              {done && !isFuture && (
                <div style={{
                  position: "absolute", bottom: 2, left: "50%", transform: "translateX(-50%)",
                  width: 3, height: 3, borderRadius: "50%", background: color || "#4ECDC4",
                }} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LogList({ log }) {
  // Build sorted list of logged days (past only, newest first)
  const today = dateKey(new Date());
  const entries = Object.entries(log)
    .filter(([key]) => key <= today)
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, 30); // max 30 entries

  if (entries.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "32px 0" }}>
        <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 13, fontFamily: "'DM Mono', monospace" }}>
          Belum ada log latihan
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {entries.map(([dateStr, entry]) => {
        const d = new Date(dateStr + "T00:00:00");
        const schedIdx = getScheduleIndexForDate(d);
        const sched = SCHEDULE[schedIdx];
        const color = dayColor(log, dateStr);
        const done = isDayDone(log, dateStr);

        const label = d.toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short" });
        const exerciseCount = entry.exercises?.length || 0;

        return (
          <div key={dateStr} style={{
            background: "rgba(255,255,255,0.03)",
            border: `1px solid ${done && color ? color + "30" : "rgba(255,255,255,0.07)"}`,
            borderRadius: 12,
            padding: "12px 14px",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}>
            {/* Color dot */}
            <div style={{
              width: 8, height: 8, borderRadius: "50%", flexShrink: 0,
              background: done && color ? color : "rgba(255,255,255,0.15)",
            }} />

            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{sched?.focus}</span>
                <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, fontFamily: "'DM Mono', monospace" }}>{label}</span>
              </div>
              <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, margin: "2px 0 0", fontFamily: "'DM Mono', monospace" }}>
                {sched?.rest
                  ? "Rest day"
                  : sched?.apnea
                  ? (sched.apnea === "co2" ? "CO₂ Table" : "O₂ Table")
                  : exerciseCount > 0
                  ? `${exerciseCount} gerakan dicatat`
                  : "—"}
              </p>
            </div>

            {/* Status badge */}
            <span style={{
              fontSize: 10, fontFamily: "'DM Mono', monospace", fontWeight: 600,
              padding: "3px 8px", borderRadius: 20,
              background: done ? `${color || "#4ECDC4"}20` : "rgba(255,255,255,0.05)",
              color: done ? (color || "#4ECDC4") : "rgba(255,255,255,0.25)",
              border: `1px solid ${done ? (color || "#4ECDC4") + "40" : "rgba(255,255,255,0.08)"}`,
            }}>
              {done ? "SELESAI" : "TERLEWAT"}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function HistoryTab({ log }) {
  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());

  const streak = calcStreak(log);
  const totalDone = Object.entries(log).filter(([k, v]) => isDayDone(log, k)).length;

  const prevMonth = () => {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    const isCurrentMonth = viewYear === now.getFullYear() && viewMonth === now.getMonth();
    if (isCurrentMonth) return;
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0); }
    else setViewMonth(m => m + 1);
  };

  const isCurrentMonth = viewYear === now.getFullYear() && viewMonth === now.getMonth();

  return (
    <div style={{ padding: "24px 20px 100px" }}>
      <h2 style={{ fontSize: 24, fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#fff", marginBottom: 20 }}>Histori</h2>

      {/* Streak & stats */}
      <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
        <div style={{
          flex: 1, background: "rgba(78,205,196,0.08)", border: "1px solid rgba(78,205,196,0.2)",
          borderRadius: 14, padding: "14px 16px", textAlign: "center",
        }}>
          <p style={{ color: "#4ECDC4", fontSize: 28, fontFamily: "'Syne', sans-serif", fontWeight: 800, margin: 0, lineHeight: 1 }}>
            {streak}
          </p>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, margin: "6px 0 0", fontFamily: "'DM Mono', monospace", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            Streak
          </p>
        </div>
        <div style={{
          flex: 1, background: "rgba(69,183,209,0.08)", border: "1px solid rgba(69,183,209,0.2)",
          borderRadius: 14, padding: "14px 16px", textAlign: "center",
        }}>
          <p style={{ color: "#45B7D1", fontSize: 28, fontFamily: "'Syne', sans-serif", fontWeight: 800, margin: 0, lineHeight: 1 }}>
            {totalDone}
          </p>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, margin: "6px 0 0", fontFamily: "'DM Mono', monospace", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            Total Sesi
          </p>
        </div>
        <div style={{
          flex: 1, background: "rgba(150,206,180,0.08)", border: "1px solid rgba(150,206,180,0.2)",
          borderRadius: 14, padding: "14px 16px", textAlign: "center",
        }}>
          <p style={{ color: "#96CEB4", fontSize: 28, fontFamily: "'Syne', sans-serif", fontWeight: 800, margin: 0, lineHeight: 1 }}>
            {streak > 0 ? "🔥" : "—"}
          </p>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, margin: "6px 0 0", fontFamily: "'DM Mono', monospace", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            On Fire
          </p>
        </div>
      </div>

      {/* Mini calendar */}
      <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "16px", marginBottom: 24 }}>
        {/* Month nav */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <button onClick={prevMonth} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.4)", fontSize: 16, padding: "4px 8px" }}>‹</button>
          <span style={{ color: "#fff", fontSize: 13, fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>
            {MONTH_NAMES[viewMonth]} {viewYear}
          </span>
          <button onClick={nextMonth} style={{ background: "none", border: "none", cursor: "pointer", color: isCurrentMonth ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.4)", fontSize: 16, padding: "4px 8px" }}>›</button>
        </div>

        <MiniCalendar year={viewYear} month={viewMonth} log={log} />

        {/* Legend */}
        <div style={{ display: "flex", gap: 14, marginTop: 14, flexWrap: "wrap" }}>
          {[
            { color: "#4ECDC4", label: "Strength" },
            { color: "#45B7D1", label: "Apnea" },
            { color: "#4a5568", label: "Rest" },
          ].map(({ color, label }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: color }} />
              <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 10, fontFamily: "'DM Mono', monospace" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Log list */}
      <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", marginBottom: 12 }}>
        Log Terbaru
      </p>
      <LogList log={log} />
    </div>
  );
}
