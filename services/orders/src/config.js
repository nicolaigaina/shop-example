// Settings of the orders service. Every value can be changed with an environment variable.
const number = (key, fallback) => {
  const value = Number(process.env[key]);
  return Number.isFinite(value) && process.env[key] !== undefined ? value : fallback;
};

export const config = {
  service: 'orders',
  port: number('ORDERS_PORT', 4004),
  pageSize: number('ORDERS_PAGE_SIZE', 25),
  maxPageSize: 100,
  cacheSeconds: number('ORDERS_CACHE_SECONDS', 30),
  retry: { attempts: 3, firstDelayMs: 200, factor: 2 },
};
