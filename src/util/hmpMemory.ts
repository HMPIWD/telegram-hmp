import { clearBlurCache } from './blurCache';
import { trimIdleMemoryCache } from './mediaLoader';
import { trimProgressiveCache } from './progressiveLoader';

const HIDDEN_TRIM_DELAY_MS = 15000;
const HMP_IDLE_MEDIA_ENTRIES = 64;

function trimHmpMemory() {
  trimIdleMemoryCache(HMP_IDLE_MEDIA_ENTRIES);
  trimProgressiveCache();
  clearBlurCache();
}

// HMP hides this page inside an iframe or `WebContentsView`, so `visibilitychange` alone is unreliable.
function installHmpMemoryTrim() {
  (window as Window & { __HMP_TRIM_MEMORY?: () => void }).__HMP_TRIM_MEMORY = trimHmpMemory;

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
