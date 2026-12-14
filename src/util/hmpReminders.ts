import { getActions } from '../global';

export interface HmpReminder {
  id: string;
  chatId: string;
  messageId: number;
  snippet: string;
  triggerAt: number;
}

const STORAGE_KEY = 'hmp_tg_reminders';
let checkerStarted = false;

function loadReminders(): HmpReminder[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as HmpReminder[]) : [];
  } catch {
    return [];
  }
}

function saveReminders(list: HmpReminder[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {}
}

export function addHmpReminder(chatId: string, messageId: number, snippet: string, delayOrTomorrow: number | 'tomorrow') {
  let triggerAt: number;
  if (delayOrTomorrow === 'tomorrow') {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    d.setHours(10, 0, 0, 0);
    triggerAt = d.getTime();
  } else {
    triggerAt = Date.now() + delayOrTomorrow * 1000;
  }

  const list = loadReminders();
  list.push({
    id: `${chatId}_${messageId}_${Date.now()}`,
    chatId,
    messageId,
    snippet: snippet.slice(0, 120) || 'Сообщение',
    triggerAt,
  });
  saveReminders(list);
  return triggerAt;
}

export function initHmpRemindersChecker() {
  if (checkerStarted || typeof window === 'undefined') return;
  checkerStarted = true;

  const check = () => {
    const list = loadReminders();
    if (!list.length) return;

    const now = Date.now();
    const due = list.filter((r) => r.triggerAt <= now);
    if (!due.length) return;

    saveReminders(list.filter((r) => r.triggerAt > now));

    due.forEach((item) => {
      try {
        getActions().showNotification({
          title: '⏰ Напоминание (HMP)',
          message: item.snippet,
          actionText: 'Открыть',
          action: {
            action: 'focusMessage',
            payload: { chatId: item.chatId, messageId: item.messageId },
          },
        });
      } catch {}

      if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        try {
          const n = new Notification('⏰ HMP!msg Напоминание', { body: item.snippet });
          n.onclick = () => {
            window.focus();
            getActions().focusMessage({ chatId: item.chatId, messageId: item.messageId });
          };
        } catch {}
      }
    });
  };

  setInterval(check, 15000);
  setTimeout(check, 2000);
}