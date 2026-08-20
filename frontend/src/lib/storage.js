// localStorage helpers for session history, streaks, and settings.
// Kept separate from db.js (IndexedDB) since these are small JSON blobs, not binary image data.

const HISTORY_KEY = 'drawgym.history';
const SETTINGS_KEY = 'drawgym.settings';

const DEFAULT_SETTINGS = {
  durationSec: 60,
  imageCount: 10,
  shuffle: true,
  loop: false,
  grayscale: false,
  mirror: false
};

export function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addHistoryEntry(entry) {
  const history = loadHistory();
  history.unshift(entry);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 500)));
  return history;
}

function dayKey(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

export function computeStats(history) {
  const totalSeconds = history.reduce((sum, h) => sum + h.durationSec, 0);
  const totalImages = history.reduce((sum, h) => sum + h.imagesCompleted, 0);
  const totalSessions = history.length;

  const days = new Set(history.map((h) => dayKey(h.finishedAt)));
  let streak = 0;
  const cursor = new Date();
  while (days.has(dayKey(cursor.getTime()))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return { totalSeconds, totalImages, totalSessions, streak, activeDays: days.size };
}
