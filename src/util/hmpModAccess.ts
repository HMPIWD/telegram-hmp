import { useEffect, useState } from '../lib/teact/teact';

import { getHmpAiAuth, subscribeHmpAiAuth } from './hmpAiAuth';

export interface HmpModAccessState {
  isLoaded: boolean;
  isAdmin: boolean;
  modEnabled: boolean;
  features: string[];
  expiresAt: string | null;
}

const DEFAULT_ACCESS: HmpModAccessState = {
  isLoaded: false,
  isAdmin: false,
  modEnabled: false,
  features: [],
  expiresAt: null,
};

const FEATURE_ALIASES: Record<string, string[]> = {
  voiceSpeed: ['voiceFx'],
  voicePreservePitch: ['voiceFx'],
  voiceTrimSilence: ['voiceFx'],
  voiceEqPreset: ['voiceFx'],
};

let currentAccess: HmpModAccessState = { ...DEFAULT_ACCESS };
let lastToken = '';
let inflightPromise: Promise<void> | undefined;
const listeners = new Set<(state: HmpModAccessState) => void>();

function notify() {
  listeners.forEach((cb) => cb(currentAccess));
}

export function getHmpModAccess(): HmpModAccessState {
  return currentAccess;
}

export function hasHmpModAccess(): boolean {
  if (currentAccess.isAdmin) return true;
  if (!currentAccess.modEnabled) return false;
  if (currentAccess.expiresAt && Date.parse(currentAccess.expiresAt) <= Date.now()) {
    return false;
  }
  return true;
}

export function hasHmpModFeature(feature: string): boolean {
  if (!hasHmpModAccess()) return false;
  if (currentAccess.isAdmin || currentAccess.features.includes('*')) return true;
  if (currentAccess.features.includes(feature)) return true;

  const aliases = FEATURE_ALIASES[feature];
  return Boolean(aliases?.some((alias) => currentAccess.features.includes(alias)));
}

export function subscribeHmpModAccess(cb: (state: HmpModAccessState) => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export async function refreshHmpModAccess(force = false): Promise<void> {
  const auth = getHmpAiAuth();
  if (!auth?.accessToken) {
    lastToken = '';
    if (currentAccess.modEnabled || currentAccess.isAdmin || !currentAccess.isLoaded) {
      currentAccess = { ...DEFAULT_ACCESS, isLoaded: true };
      notify();
    }
    return;
  }

  if (!force && auth.accessToken === lastToken && currentAccess.isLoaded && inflightPromise === undefined) {
    return;
  }

  if (inflightPromise && !force) {
    return inflightPromise;
  }

  const tokenSnapshot = auth.accessToken;
  lastToken = tokenSnapshot;

  inflightPromise = (async () => {
    try {
      const res = await fetch(`${auth.supabaseUrl}/rest/v1/rpc/get_my_mod_access`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${tokenSnapshot}`,
          apikey: auth.supabaseKey,
          'Content-Type': 'application/json',
        },
        body: '{}',
      });

      if (!res.ok) {
        currentAccess = { ...DEFAULT_ACCESS, isLoaded: true };
        notify();
        return;
      }

      const data = await res.json();
      if (getHmpAiAuth()?.accessToken !== tokenSnapshot) return;

      currentAccess = {
        isLoaded: true,
        isAdmin: Boolean(data?.is_admin),
        modEnabled: Boolean(data?.mod_enabled),
        features: Array.isArray(data?.features) ? data.features.map(String) : [],
        expiresAt: typeof data?.expires_at === 'string' ? data.expires_at : null,
      };
      notify();
    } catch {
      currentAccess = { ...DEFAULT_ACCESS, isLoaded: true };
      notify();
    } finally {
      inflightPromise = undefined;
    }
  })();

  return inflightPromise;
}

if (typeof window !== 'undefined') {
  subscribeHmpAiAuth(() => {
    void refreshHmpModAccess(true);
  });

  window.addEventListener('focus', () => {
    void refreshHmpModAccess(true);
  });

  void refreshHmpModAccess(true);
}

export function useHmpModAccess(): boolean {
  const [allowed, setAllowed] = useState<boolean>(hasHmpModAccess);

  useEffect(() => {
    setAllowed(hasHmpModAccess());
    void refreshHmpModAccess();
    return subscribeHmpModAccess(() => {
      setAllowed(hasHmpModAccess());
    });
  }, []);

  return allowed;
}

export function useHmpModFeature(feature: string): boolean {
  const [allowed, setAllowed] = useState<boolean>(() => hasHmpModFeature(feature));

  useEffect(() => {
    setAllowed(hasHmpModFeature(feature));
    void refreshHmpModAccess();
    return subscribeHmpModAccess(() => {
      setAllowed(hasHmpModFeature(feature));
    });
  }, [feature]);

  return allowed;
}