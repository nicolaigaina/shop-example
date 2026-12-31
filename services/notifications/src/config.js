// Settings of the notifications service. Every value can be changed with an environment variable.
const number = (key, fallback) => {
  const value = Number(process.env[key]);
  return Number.isFinite(value) && process.env[key] !== undefined ? value : fallback;
};

export const config = {
  service: 'notifications',
  port: number('NOTIFICATIONS_PORT', 4007),
  pageSize: number('NOTIFICATIONS_PAGE_SIZE', 25),
  maxPageSize: 100,
  cacheSeconds: number('NOTIFICATIONS_CACHE_SECONDS', 30),
  retry: { attempts: 3, firstDelayMs: 200, factor: 2 },
};
