import { SCHEDULE } from "../data/schedule";

// ─── Date helpers ────────────────────────────────────────────────
export function dateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayKey() {
  return dateKey(new Date());
}

// Format seconds → mm:ss
export function fmt(secs) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

// ─── Schedule index helpers ───────────────────────────────────────
// SCHEDULE[0] = Senin, [1] = Selasa, ..., [6] = Minggu
// JS getDay(): 0=Sun, 1=Mon, ..., 6=Sat → remap to Mon=0..Sun=6
export function getTodayScheduleIndex() {
  const day = new Date().getDay(); // 0=Sun..6=Sat
  return (day + 6) % 7; // Mon=0..Sun=6
}

export function getScheduleIndexForDate(date) {
  const day = date.getDay();
  return (day + 6) % 7;
}

// Returns the date string (YYYY-MM-DD) that corresponds to SCHEDULE[i]
// relative to today's week (Mon–Sun)
export function getDateKeyForIndex(scheduleIndex) {
  const today = new Date();
  const todayIdx = getTodayScheduleIndex(); // Mon=0
  const diff = scheduleIndex - todayIdx;
  const target = new Date(today);
  target.setDate(today.getDate() + diff);
  return dateKey(target);
}

// ─── Log persistence (localStorage) ──────────────────────────────
const LOG_KEY = "apnos_log";

export function getLog() {
  try {
    const raw = localStorage.getItem(LOG_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function setLog(log) {
  try {
    localStorage.setItem(LOG_KEY, JSON.stringify(log));
  } catch {
    // storage quota exceeded — silently ignore
  }
}

// ─── Day status helpers ───────────────────────────────────────────
export function isDayDone(log, dateStr) {
  return Boolean(log[dateStr]?.done);
}

// Returns the colour associated with the schedule type for that day
export function dayColor(log, dateStr) {
  const date = new Date(dateStr + "T00:00:00");
  const idx = getScheduleIndexForDate(date);
  const sched = SCHEDULE[idx];
  if (!sched) return null;
  if (sched.rest) return "#4a5568";
  return sched.color || "#4ECDC4";
}

// ─── Calendar helper ──────────────────────────────────────────────
// Returns array of YYYY-MM-DD strings for every day in the given month
export function getDaysInMonth(year, month) {
  const days = [];
  const count = new Date(year, month + 1, 0).getDate();
  for (let d = 1; d <= count; d++) {
    const mm = String(month + 1).padStart(2, "0");
    const dd = String(d).padStart(2, "0");
    days.push(`${year}-${mm}-${dd}`);
  }
  return days;
}

// ─── Streak calculator ────────────────────────────────────────────
// Counts consecutive completed days going back from yesterday
// (today doesn't break the streak if not yet done)
export function calcStreak(log) {
  let streak = 0;
  const today = dateKey(new Date());
  const cursor = new Date();
  cursor.setDate(cursor.getDate() - 1); // start from yesterday

  while (true) {
    const key = dateKey(cursor);
    if (key < "2020-01-01") break; // safety limit

    const idx = getScheduleIndexForDate(cursor);
    const sched = SCHEDULE[idx];

    // Rest days don't break the streak but don't add to it either
    if (sched?.rest) {
      cursor.setDate(cursor.getDate() - 1);
      continue;
    }

    if (isDayDone(log, key)) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  // If today is already done, count it too
  if (isDayDone(log, today)) {
    const todayIdx = getTodayScheduleIndex();
    const todaySched = SCHEDULE[todayIdx];
    if (!todaySched?.rest) streak++;
  }

  return streak;
}
