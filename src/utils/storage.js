export const getLog = () => {
  try {
    return JSON.parse(localStorage.getItem("apnos_log") || "{}");
  } catch {
    return {};
  }
};

export const setLog = (log) => {
  localStorage.setItem("apnos_log", JSON.stringify(log));
};

export const todayKey = () => new Date().toISOString().split("T")[0];

export const fmt = (s) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

// Maps JS getDay() (0=Sun) to SCHEDULE index (0=Sen)
export const getTodayScheduleIndex = () => {
  const map = [6, 0, 1, 2, 3, 4, 5]; // Sun→6(MIN), Mon→0(SEN), ...
  return map[new Date().getDay()];
};

// Returns the date key for a given schedule index relative to today
export const getDateKeyForIndex = (schedIdx) => {
  const todayIdx = getTodayScheduleIndex();
  const d = new Date();
  d.setDate(d.getDate() + (schedIdx - todayIdx));
  return d.toISOString().split("T")[0];
};

// Returns YYYY-MM-DD for a Date object
export const dateKey = (d) => d.toISOString().split("T")[0];

// Returns schedule index (0=SEN..6=MIN) for a given Date
export const getScheduleIndexForDate = (d) => {
  const map = [6, 0, 1, 2, 3, 4, 5];
  return map[d.getDay()];
};

// Returns true if a given date is considered "done" in the log
// Rest days count as done automatically (no action needed)
import { SCHEDULE } from "../data/schedule";
export const isDayDone = (log, dateStr) => {
  const entry = log[dateStr];
  if (!entry) return false;
  // If marked done explicitly
  if (entry.done) return true;
  // Rest day: auto-counted as done if it's in the past or today
  const d = new Date(dateStr + "T00:00:00");
  const schedIdx = getScheduleIndexForDate(d);
  const sched = SCHEDULE[schedIdx];
  if (sched?.rest) return true;
  return false;
};

// Calculate current streak: consecutive days done up to today
export const calcStreak = (log) => {
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const cursor = new Date(today);

  // Walk backwards from today
  for (let i = 0; i < 365; i++) {
    const key = dateKey(cursor);
    const done = isDayDone(log, key);
    if (done) {
      streak++;
    } else {
      // If today isn't done yet, don't break streak — skip today only
      if (i === 0) {
        cursor.setDate(cursor.getDate() - 1);
        continue;
      }
      break;
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
};

// Get all days in a given month as YYYY-MM-DD strings
export const getDaysInMonth = (year, month) => {
  const days = [];
  const d = new Date(year, month, 1);
  while (d.getMonth() === month) {
    days.push(dateKey(d));
    d.setDate(d.getDate() + 1);
  }
  return days;
};

// Get display color for a log entry
export const dayColor = (log, dateStr) => {
  const d = new Date(dateStr + "T00:00:00");
  const schedIdx = getScheduleIndexForDate(d);
  const sched = SCHEDULE[schedIdx];
  if (!sched) return null;
  const entry = log[dateStr];
  if (!entry && !sched.rest) return null;
  if (sched.rest) return "#4a5568"; // gray for rest
  if (entry?.done) {
    if (sched.apnea) return "#45B7D1"; // blue for apnea
    return "#4ECDC4"; // teal for strength
  }
  return null;
};
