// A small cache in front of the notifications repository: the same message is asked for many times a minute.
export function createCache(seconds, clock = () => Date.now()) {
  const entries = new Map();
  return {
    get(key) {
      const entry = entries.get(key);
      if (!entry) return undefined;
      if (clock() > entry.until) {
        entries.delete(key);
        return undefined;
      }
      return entry.value;
    },
    set(key, value) {
      entries.set(key, { value, until: clock() + seconds * 1000 });
      return value;
    },
    forget(key) {
      entries.delete(key);
    },
    get size() {
      return entries.size;
    },
  };
}
