type HmpWasmExports = {
  memory: WebAssembly.Memory;
  hmp_average_color_input_ptr: () => number;
  hmp_average_color_input_capacity: () => number;
  hmp_average_color: (length: number, isFloat16: number) => void;
  hmp_average_color_output_ptr: () => number;
  hmp_box_blur: (width: number, height: number, radius: number, iterations: number) => number;
  hmp_waveform_input_ptr?: () => number;
  hmp_waveform_input_capacity?: () => number;
  hmp_waveform_reset?: () => void;
  hmp_waveform_push?: (length: number) => void;
  hmp_waveform_finish?: () => number;
  hmp_waveform_output_ptr?: () => number;
  hmp_waveform_peaks_ptr?: () => number;
  hmp_waveform_peaks_len?: () => number;
  hmp_waveform_last_block_max?: () => number;
  hmp_find_factor?: (pq: bigint, attempt: number) => bigint;
};

type WaveformExports = {
  memory: WebAssembly.Memory;
  hmp_waveform_input_ptr: () => number;
  hmp_waveform_input_capacity: () => number;
  hmp_waveform_reset: () => void;
  hmp_waveform_push: (length: number) => void;
  hmp_waveform_finish: () => number;
  hmp_waveform_output_ptr: () => number;
  hmp_waveform_peaks_ptr: () => number;
  hmp_waveform_peaks_len: () => number;
  hmp_waveform_last_block_max: () => number;
};

type PixelData = {
  readonly buffer: ArrayBufferLike;
  readonly byteOffset: number;
  readonly byteLength: number;
  readonly BYTES_PER_ELEMENT?: number;
};

export type HmpWasm = {
  exports: HmpWasmExports;
};

const MAX_U64 = 0xffffffffffffffffn;

let loadPromise: Promise<HmpWasm | undefined> | undefined;
let loadedHmpWasm: HmpWasm | undefined;

export function loadHmpWasm() {
  if (!loadPromise) {
    loadPromise = fetchHmpWasm()
      .then((wasm) => {
        loadedHmpWasm = wasm;
        return wasm;
      })
      .catch(() => undefined);
  }
  return loadPromise;
}

export function getLoadedHmpWasm() {
  return loadedHmpWasm;
}

export function findPqFactor(
  wasm: HmpWasm | undefined,
  pq: bigint,
  attempt: number,
): { factor: bigint | undefined } | undefined {
  const findFactor = wasm?.exports.hmp_find_factor;
  if (!findFactor || pq < 15n || pq > MAX_U64) return undefined;

  try {
    const factor = BigInt.asUintN(64, findFactor(pq, attempt));
    return { factor: factor === 0n ? undefined : factor };
  } catch {
    return undefined;
  }
}

export function computeAverageColor(
  wasm: HmpWasm | undefined,
  data: PixelData,
): [number, number, number, number] | undefined {
  if (!wasm) return undefined;

  const { exports } = wasm;
  const capacity = exports.hmp_average_color_input_capacity();
  if (data.byteLength > capacity) return undefined;

  new Uint8Array(exports.memory.buffer, exports.hmp_average_color_input_ptr(), data.byteLength)
    .set(new Uint8Array(data.buffer, data.byteOffset, data.byteLength));
  exports.hmp_average_color(data.byteLength, data.BYTES_PER_ELEMENT === 2 ? 1 : 0);

  const [red, green, blue, count] = new Float64Array(
    exports.memory.buffer, exports.hmp_average_color_output_ptr(), 4,
  );
  return [red, green, blue, count];
}

export function blurPixels(
  wasm: HmpWasm | undefined,
  data: PixelData,
  width: number,
  height: number,
  radius: number,
  iterations: number,
) {
  if (!wasm || data.BYTES_PER_ELEMENT !== 1) return false;

  const { exports } = wasm;
  const length = width * height * 4;
  if (!Number.isSafeInteger(length) || length > exports.hmp_average_color_input_capacity()) {
    return false;
  }
  if (data.byteLength < length || radius < 1 || radius > 256 || iterations < 1) return false;

  const input = new Uint8Array(exports.memory.buffer, exports.hmp_average_color_input_ptr(), length);
  input.set(new Uint8Array(data.buffer, data.byteOffset, length));
  if (exports.hmp_box_blur(width, height, radius, Math.min(iterations, 3)) !== 0) return false;
  new Uint8Array(data.buffer, data.byteOffset, length).set(input);
  return true;
}

function getWaveformExports(wasm: HmpWasm | undefined): WaveformExports | undefined {
  const exports = wasm?.exports;
  if (!exports?.memory || !exports.hmp_waveform_input_ptr || !exports.hmp_waveform_input_capacity
    || !exports.hmp_waveform_reset || !exports.hmp_waveform_push || !exports.hmp_waveform_finish
    || !exports.hmp_waveform_output_ptr || !exports.hmp_waveform_peaks_ptr
    || !exports.hmp_waveform_peaks_len || !exports.hmp_waveform_last_block_max) {
    return undefined;
  }
  return exports as WaveformExports;
}

export function startWaveform(wasm: HmpWasm | undefined) {
  const exports = getWaveformExports(wasm);
  if (!exports) return false;
  try {
    exports.hmp_waveform_reset();
    return true;
  } catch {
    return false;
  }
}

export function pushWaveformSamples(wasm: HmpWasm | undefined, samples: Float32Array) {
  const exports = getWaveformExports(wasm);
  if (!exports) return undefined;
  const capacity = exports.hmp_waveform_input_capacity();
  if (!capacity) return undefined;

  try {
    for (let offset = 0; offset < samples.length; offset += capacity) {
      const length = Math.min(capacity, samples.length - offset);
      new Float32Array(exports.memory.buffer, exports.hmp_waveform_input_ptr(), length)
        .set(samples.subarray(offset, offset + length));
      exports.hmp_waveform_push(length);
    }
    return exports.hmp_waveform_last_block_max();
  } catch {
    return undefined;
  }
}

export function getWaveformPeaks(wasm: HmpWasm | undefined): number[] | undefined {
  const exports = getWaveformExports(wasm);
  if (!exports) return undefined;

  try {
    const length = exports.hmp_waveform_peaks_len();
    return Array.from(new Float64Array(
      exports.memory.buffer, exports.hmp_waveform_peaks_ptr(), length,
    ));
  } catch {
    return undefined;
  }
}

export function finishWaveform(wasm: HmpWasm | undefined): Uint8Array | undefined {
  const exports = getWaveformExports(wasm);
  if (!exports) return undefined;

  try {
    const length = exports.hmp_waveform_finish();
    const ptr = exports.hmp_waveform_output_ptr();
    return new Uint8Array(exports.memory.buffer.slice(ptr, ptr + length));
  } catch {
    return undefined;
  }
}

async function fetchHmpWasm(): Promise<HmpWasm> {
  if (typeof WebAssembly === 'undefined') throw new Error('WebAssembly is unavailable');

  const url = `${import.meta.env.BASE_URL || '/'}wasm/hmp_core.wasm`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to load HMP WASM: ${response.status}`);

  const { instance } = await WebAssembly.instantiate(await response.arrayBuffer());
  const exports = instance.exports as unknown as HmpWasmExports;
  if (!exports.memory || typeof exports.hmp_average_color !== 'function'
    || typeof exports.hmp_box_blur !== 'function') {
    throw new Error('HMP WASM exports are missing');
  }

  return { exports };
}
