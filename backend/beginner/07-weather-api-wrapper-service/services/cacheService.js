const cache = new Map();
const CACHE_TTL = 10 * 60 * 1000;
export function getCachedWeather(city) {
  const entry = cache.get(city);
  if (!entry) {
    return null;
  }
  if (Date.now() > entry.expirationTime) {
    cache.delete(city);
    return null;
  }
  return entry.data;
}
export function cacheWeather(city, data) {
  const expirationTime = Date.now() + CACHE_TTL;
  const cacheEntry = { data, expirationTime };
  cache.set(city, cacheEntry);
}
