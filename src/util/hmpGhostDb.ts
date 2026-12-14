import type { ApiMessage } from '../api/types';

const DB_NAME = 'hmp_ghost_db';
const STORE_NAME = 'messages';
const DB_VERSION = 1;

let dbPromise: Promise<IDBDatabase> | undefined;

function openGhostDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: ['chatId', 'id'] });
        store.createIndex('by_chatId', 'chatId', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

export async function saveGhostMessage(message: ApiMessage): Promise<void> {
  try {
    const db = await openGhostDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(message);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore IDB quota/private-mode errors silently
  }
}

export async function getGhostMessagesByChat(chatId: string): Promise<ApiMessage[]> {
  try {
    const db = await openGhostDb();
    return await new Promise<ApiMessage[]>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const index = tx.objectStore(STORE_NAME).index('by_chatId');
      const req = index.getAll(chatId);
      req.onsuccess = () => resolve((req.result as ApiMessage[]) || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}