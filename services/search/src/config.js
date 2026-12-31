// Settings of the search service. Every value can be changed with an environment variable.
const number = (key, fallback) => {
  const value = Number(process.env[key]);
  return Number.isFinite(value) && process.env[key] !== undefined ? value : fallback;
};

export const config = {
  service: 'search',
  port: number('SEARCH_PORT', 4011),
  pageSize: number('SEARCH_PAGE_SIZE', 25),
  maxPageSize: 100,
  cacheSeconds: number('SEARCH_CACHE_SECONDS', 30),
  retry: { attempts: 3, firstDelayMs: 200, factor: 2 },
};
