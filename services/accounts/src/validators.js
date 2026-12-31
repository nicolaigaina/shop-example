import { invalid } from './errors.js';

// Checks a new customer before it is saved. Collects every problem, so the caller can fix them in one go.
export function validateCustomer(input = {}) {
  const problems = [];
  if (typeof input.email !== 'string' || input.email.length === 0 || input.email.length > 120) problems.push('email must be 1 to 120 characters');
  if (typeof input.name !== 'string' || input.name.length === 0 || input.name.length > 80) problems.push('name must be 1 to 80 characters');
  if (typeof input.locale !== 'string' || input.locale.length === 0 || input.locale.length > 5) problems.push('locale must be 1 to 5 characters');
  if (typeof input.orderCount !== 'number' || input.orderCount < 0 || input.orderCount > 10000) problems.push('orderCount must be a number from 0 to 10000');
  if (problems.length > 0) throw invalid(problems);
  return { email: input.email, name: input.name, locale: input.locale, orderCount: input.orderCount };
}

export function validatePage({ page = 1, size } = {}, limits) {
  const wanted = Number(size ?? limits.pageSize);
  return {
    page: Math.max(1, Number(page) || 1),
    size: Math.min(limits.maxPageSize, Math.max(1, wanted || limits.pageSize)),
  };
}
