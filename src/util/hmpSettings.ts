export type HmpEqPreset = 'off' | 'voice' | 'bass' | 'clean';

export interface HmpModSettings {
  adblock: boolean;
  exactTimestamps: boolean;
  stripExif: boolean;
  ghostMode: boolean;
  compactMode: boolean;
  desktopStickerSidebar: boolean;
  whisperAi: boolean;
  pluginEngine: boolean;
  voiceSpeed: number;
  voicePreservePitch: boolean;
  voiceTrimSilence: boolean;
  voiceEqPreset: HmpEqPreset;
}

const STORAGE_KEY = 'hmp_tg_settings';

import { hasHmpModAccess, hasHmpModFeature } from './hmpModAccess';

const DEFAULT_SETTINGS: HmpModSettings = {
  adblock: true,
  exactTimestamps: false,
  stripExif: true,
  ghostMode: false,
  compactMode: false,
  desktopStickerSidebar: true,
  whisperAi: true,
  pluginEngine: true,
  voiceSpeed: 1,
  voicePreservePitch: true,
  voiceTrimSilence: false,
  voiceEqPreset: 'off',
};

const VANILLA_DISABLED_SETTINGS: HmpModSettings = {
  adblock: false,
  exactTimestamps: false,
  stripExif: false,
  ghostMode: false,
  compactMode: false,
  desktopStickerSidebar: false,
  whisperAi: false,
  pluginEngine: false,
  voiceSpeed: 1,
  voicePreservePitch: true,
  voiceTrimSilence: false,
  voiceEqPreset: 'off',
};

function loadSettings(): HmpModSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

let cachedSettings: HmpModSettings = loadSettings();
const listeners = new Set<(settings: HmpModSettings) => void>();

export function getHmpSettings(): HmpModSettings {
  if (!hasHmpModAccess()) {
    return { ...VANILLA_DISABLED_SETTINGS };
  }
  const result = { ...cachedSettings };
  (Object.keys(VANILLA_DISABLED_SETTINGS) as (keyof HmpModSettings)[]).forEach((key) => {
    if (!hasHmpModFeature(key)) {
      (result as Record<string, unknown>)[key] = VANILLA_DISABLED_SETTINGS[key];
    }
  });
  return result;
}

export function getHmpSetting<K extends keyof HmpModSettings>(key: K): HmpModSettings[K] {
  if (!hasHmpModFeature(key)) {
    return VANILLA_DISABLED_SETTINGS[key];
  }
  return cachedSettings[key];
}

export function setHmpSetting<K extends keyof HmpModSettings>(key: K, value: HmpModSettings[K]): void {
  if (!hasHmpModFeature(key)) {
    return;
  }
  cachedSettings = { ...cachedSettings, [key]: value };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cachedSettings));
  } catch {}
  listeners.forEach((cb) => cb(getHmpSettings()));
}

export function subscribeHmpSettings(callback: (settings: HmpModSettings) => void): () => void {
  listeners.add(callback);
  return () => listeners.delete(callback);
}