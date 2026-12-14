import { useEffect, useState } from '../lib/teact/teact';

import { hasHmpModFeature, subscribeHmpModAccess } from './hmpModAccess';

let isOpen = false;
const listeners = new Set<(open: boolean) => void>();

export function getStickerSidebarOpen(): boolean {
  return hasHmpModFeature('desktopStickerSidebar') && isOpen;
}

export function setStickerSidebarOpen(next: boolean) {
  const allowedNext = next && hasHmpModFeature('desktopStickerSidebar');
  if (isOpen === allowedNext) return;
  isOpen = allowedNext;
  listeners.forEach((cb) => cb(getStickerSidebarOpen()));
}

export function toggleStickerSidebar() {
  setStickerSidebarOpen(!isOpen);
}

export function useHmpStickerSidebar(): boolean {
  const [open, setOpen] = useState(getStickerSidebarOpen);

  useEffect(() => {
    const sync = () => setOpen(getStickerSidebarOpen());
    sync();
    listeners.add(setOpen);
    const unsubAccess = subscribeHmpModAccess(() => {
      if (!hasHmpModFeature('desktopStickerSidebar') && isOpen) {
        isOpen = false;
      }
      sync();
    });
    return () => {
      listeners.delete(setOpen);
      unsubAccess();
    };
  }, []);

  return open;
}