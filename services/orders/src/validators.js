import { invalid } from './errors.js';

// Checks a new order before it is saved. Collects every problem, so the caller can fix them in one go.
export function validateOrder(input = {}) {
  const problems = [];
  if (typeof input.customerId !== 'string' || input.customerId.length === 0 || input.customerId.length > 40) problems.push('customerId must be 1 to 40 characters');
  if (typeof input.totalCents !== 'number' || input.totalCents < 0 || input.totalCents > 9000000) problems.push('totalCents must be a number from 0 to 9000000');
  if (typeof input.currency !== 'string' || input.currency.length === 0 || input.currency.length > 3) problems.push('currency must be 1 to 3 characters');
  if (problems.length > 0) throw invalid(problems);
  return { customerId: input.customerId, totalCents: input.totalCents, currency: input.currency };
}

export function validatePage({ page = 1, size } = {}, limits) {
  const wanted = Number(size ?? limits.pageSize);
  return {
    page: Math.max(1, Number(page) || 1),
    size: Math.min(limits.maxPageSize, Math.max(1, wanted || limits.pageSize)),
  };
}
