const STORAGE_KEY = 'hmp_tg_wellbeing_v1';
const MAX_DAYS = 7;

export type WellbeingDayData = Record<string, { title: string; seconds: number }>;
export type WellbeingStore = Record<string, WellbeingDayData>; // YYYY-MM-DD -> chatId -> data

function getTodayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function loadStore(): WellbeingStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as WellbeingStore;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - MAX_DAYS);
    const cutoffMs = cutoff.getTime();

    const pruned: WellbeingStore = {};
    Object.keys(parsed).forEach((dateKey) => {
      const ts = new Date(dateKey).getTime();
      if (!Number.isNaN(ts) && ts >= cutoffMs) {
        pruned[dateKey] = parsed[dateKey];
      }
    });
    return pruned;
  } catch {
    return {};
  }
}

export function recordWellbeingSeconds(chatId: string, title: string, seconds: number) {
  if (!chatId || seconds <= 0) return;
  try {
    const store = loadStore();
    const today = getTodayKey();
    if (!store[today]) store[today] = {};
    const prev = store[today][chatId];
    store[today][chatId] = {
      title: title || prev?.title || chatId,
      seconds: (prev?.seconds || 0) + seconds,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {}
}

export function getWeeklyWellbeingSummary(): {
  totalSeconds: number;
  topChats: { chatId: string; title: string; seconds: number }[];
} {
  const store = loadStore();
  const byChat: Record<string, { title: string; seconds: number }> = {};
  let totalSeconds = 0;

  Object.values(store).forEach((dayData) => {
    Object.entries(dayData).forEach(([chatId, info]) => {
      totalSeconds += info.seconds;
      if (!byChat[chatId]) {
        byChat[chatId] = { title: info.title, seconds: info.seconds };
      } else {
        byChat[chatId].seconds += info.seconds;
        if (info.title) byChat[chatId].title = info.title;
      }
    });
  });

  const topChats = Object.entries(byChat)
    .map(([chatId, info]) => ({ chatId, ...info }))
    .sort((a, b) => b.seconds - a.seconds)
    .slice(0, 6);

  return { totalSeconds, topChats };
}

export function clearWellbeingStats() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
}

export function formatWellbeingDuration(totalSec: number): string {
  if (totalSec < 60) return `${totalSec} сек`;
  const mins = Math.floor(totalSec / 60);
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  if (hours > 0) return `${hours} ч ${remMins} мин`;
  return `${mins} мин`;
}