import { getHmpSetting, type HmpEqPreset } from '../hmpSettings';

type AudioGraph = {
  source: MediaElementAudioSourceNode;
  highpass: BiquadFilterNode;
  lowshelf: BiquadFilterNode;
  peak: BiquadFilterNode;
  lowpass: BiquadFilterNode;
  analyser: AnalyserNode;
  pcmBuffer: Float32Array<ArrayBuffer>;
  silentSinceMs: number;
};

let sharedAudioCtx: AudioContext | undefined;
const elementGraphs = new WeakMap<HTMLMediaElement, AudioGraph>();

function getOrCreateAudioContext(): AudioContext | undefined {
  if (sharedAudioCtx) {
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  }

  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return undefined;
  sharedAudioCtx = new Ctx();
  return sharedAudioCtx;
}

function ensureElementGraph(element: HTMLMediaElement): AudioGraph | undefined {
  const existing = elementGraphs.get(element);
  if (existing) {
    if (sharedAudioCtx?.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    return existing;
  }

  const ctx = getOrCreateAudioContext();
  if (!ctx) return undefined;

  try {
    const source = ctx.createMediaElementSource(element);
    const highpass = ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.value = 20;

    const lowshelf = ctx.createBiquadFilter();
    lowshelf.type = 'lowshelf';
    lowshelf.frequency.value = 140;
    lowshelf.gain.value = 0;

    const peak = ctx.createBiquadFilter();
    peak.type = 'peaking';
    peak.frequency.value = 2500;
    peak.Q.value = 1.1;
    peak.gain.value = 0;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 20000;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 512;

    source.connect(highpass);
    highpass.connect(lowshelf);
    lowshelf.connect(peak);
    peak.connect(lowpass);
    lowpass.connect(analyser);
    analyser.connect(ctx.destination);

    const graph: AudioGraph = {
      source,
      highpass,
      lowshelf,
      peak,
      lowpass,
      analyser,
      pcmBuffer: new Float32Array(new ArrayBuffer(analyser.fftSize * 4)),
      silentSinceMs: 0,
    };
    elementGraphs.set(element, graph);
    return graph;
  } catch {
    return undefined;
  }
}

function applyEqPreset(graph: AudioGraph, preset: HmpEqPreset) {
  switch (preset) {
    case 'voice':
      graph.highpass.frequency.value = 130;
      graph.lowshelf.gain.value = -2;
      graph.peak.frequency.value = 2600;
      graph.peak.gain.value = 6.5;
      graph.lowpass.frequency.value = 16000;
      break;
    case 'bass':
      graph.highpass.frequency.value = 25;
      graph.lowshelf.gain.value = 7.5;
      graph.peak.gain.value = 0;
      graph.lowpass.frequency.value = 20000;
      break;
    case 'clean':
      graph.highpass.frequency.value = 180;
      graph.lowshelf.gain.value = -4;
      graph.peak.frequency.value = 2200;
      graph.peak.gain.value = 4;
      graph.lowpass.frequency.value = 5500;
      break;
    case 'off':
    default:
      graph.highpass.frequency.value = 20;
      graph.lowshelf.gain.value = 0;
      graph.peak.gain.value = 0;
      graph.lowpass.frequency.value = 20000;
      break;
  }
}

export function applyVoiceFx(element: HTMLMediaElement, mediaType?: string) {
  const preservePitch = mediaType === 'voice' ? getHmpSetting('voicePreservePitch') : true;
  const mediaEl = element as HTMLMediaElement & {
    preservesPitch?: boolean;
    mozPreservesPitch?: boolean;
    webkitPreservesPitch?: boolean;
  };
  mediaEl.preservesPitch = preservePitch;
  mediaEl.mozPreservesPitch = preservePitch;
  mediaEl.webkitPreservesPitch = preservePitch;

  if (mediaType !== 'voice') {
    const existing = elementGraphs.get(element);
    if (existing) applyEqPreset(existing, 'off');
    return;
  }

  const eqPreset = getHmpSetting('voiceEqPreset');
  const trimSilence = getHmpSetting('voiceTrimSilence');
  if (eqPreset === 'off' && !trimSilence && !elementGraphs.has(element)) {
    return;
  }

  const graph = ensureElementGraph(element);
  if (graph) {
    applyEqPreset(graph, eqPreset);
  }
}

export function computeSmartPlaybackRate(
  element: HTMLMediaElement,
  baseRate: number,
  mediaType?: string,
): number {
  if (mediaType !== 'voice' || !getHmpSetting('voiceTrimSilence')) {
    return baseRate;
  }

  const graph = elementGraphs.get(element) || ensureElementGraph(element);
  if (!graph) return baseRate;

  graph.analyser.getFloatTimeDomainData(graph.pcmBuffer);
  let sumSq = 0;
  for (let i = 0; i < graph.pcmBuffer.length; i++) {
    const v = graph.pcmBuffer[i];
    sumSq += v * v;
  }
  const rms = Math.sqrt(sumSq / graph.pcmBuffer.length);
  const now = performance.now();

  if (rms < 0.012) {
    if (!graph.silentSinceMs) graph.silentSinceMs = now;
    if (now - graph.silentSinceMs > 220) {
      return Math.min(4, Math.max(2.75, baseRate * 2));
    }
  } else {
    graph.silentSinceMs = 0;
  }

  return baseRate;
}