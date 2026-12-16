import { trimIdleMemoryCache } from './mediaLoader';
import { trimProgressiveCache } from './progressiveLoader';

const HIDDEN_TRIM_DELAY_MS = 15000;

function trimHmpMemory() {
  trimIdleMemoryCache();
  trimProgressiveCache();
}

// HMP hosts the client inside an iframe and an Electron WebContentsView, so the page can be hidden
// without Chromium reporting it. Both hosts call the exposed hook after the view goes away, and the
// page trims itself when the document becomes hidden later.
function installHmpMemoryTrim() {
  (window as any).__HMP_TRIM_MEMORY = trimHmpMemory;

  let hiddenTrimTimer: number | undefined;
  document.addEventListener('visibilitychange', () => {
    window.clearTimeout(hiddenTrimTimer);
    hiddenTrimTimer = undefined;
    if (!document.hidden) return;

    hiddenTrimTimer = window.setTimeout(() => {
      hiddenTrimTimer = undefined;
      trimHmpMemory();
    }, HIDDEN_TRIM_DELAY_MS);
  });

  window.addEventListener('pagehide', trimHmpMemory);
}

if (typeof window !== 'undefined') {
  installHmpMemoryTrim();
}
