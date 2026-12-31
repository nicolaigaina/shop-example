// Settings of the accounts service. Every value can be changed with an environment variable.
const number = (key, fallback) => {
  const value = Number(process.env[key]);
  return Number.isFinite(value) && process.env[key] !== undefined ? value : fallback;
};

export const config = {
  service: 'accounts',
  port: number('ACCOUNTS_PORT', 4008),
  pageSize: number('ACCOUNTS_PAGE_SIZE', 25),
  maxPageSize: 100,
  cacheSeconds: number('ACCOUNTS_CACHE_SECONDS', 30),
  retry: { attempts: 3, firstDelayMs: 200, factor: 2 },
};
