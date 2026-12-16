import LimitedMap from './primitives/LimitedMap';

const MAX_CACHE_SIZE = 150;

export const blurCache = new LimitedMap<string, string>(MAX_CACHE_SIZE);

export function clearBlurCache() {
  blurCache.clear();
}
