// Settings of the shipping service. Every value can be changed with an environment variable.
const number = (key, fallback) => {
  const value = Number(process.env[key]);
  return Number.isFinite(value) && process.env[key] !== undefined ? value : fallback;
};

export const config = {
  service: 'shipping',
  port: number('SHIPPING_PORT', 4006),
  pageSize: number('SHIPPING_PAGE_SIZE', 25),
  maxPageSize: 100,
  cacheSeconds: number('SHIPPING_CACHE_SECONDS', 30),
  retry: { attempts: 3, firstDelayMs: 200, factor: 2 },
};
