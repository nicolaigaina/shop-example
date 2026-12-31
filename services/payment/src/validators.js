import { invalid } from './errors.js';

// Checks a new charge before it is saved. Collects every problem, so the caller can fix them in one go.
export function validateCharge(input = {}) {
  const problems = [];
  if (typeof input.orderId !== 'string' || input.orderId.length === 0 || input.orderId.length > 40) problems.push('orderId must be 1 to 40 characters');
  if (typeof input.amountCents !== 'number' || input.amountCents < 0 || input.amountCents > 9000000) problems.push('amountCents must be a number from 0 to 9000000');
  if (typeof input.currency !== 'string' || input.currency.length === 0 || input.currency.length > 3) problems.push('currency must be 1 to 3 characters');
  if (problems.length > 0) throw invalid(problems);
  return { orderId: input.orderId, amountCents: input.amountCents, currency: input.currency };
}

export function validatePage({ page = 1, size } = {}, limits) {
  const wanted = Number(size ?? limits.pageSize);
  return {
    page: Math.max(1, Number(page) || 1),
    size: Math.min(limits.maxPageSize, Math.max(1, wanted || limits.pageSize)),
  };
}
