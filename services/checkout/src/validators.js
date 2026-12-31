import { invalid } from './errors.js';

// Checks a new checkout before it is saved. Collects every problem, so the caller can fix them in one go.
export function validateCheckout(input = {}) {
  const problems = [];
  if (typeof input.cartId !== 'string' || input.cartId.length === 0 || input.cartId.length > 40) problems.push('cartId must be 1 to 40 characters');
  if (typeof input.totalCents !== 'number' || input.totalCents < 0 || input.totalCents > 9000000) problems.push('totalCents must be a number from 0 to 9000000');
  if (typeof input.country !== 'string' || input.country.length === 0 || input.country.length > 2) problems.push('country must be 1 to 2 characters');
  if (problems.length > 0) throw invalid(problems);
  return { cartId: input.cartId, totalCents: input.totalCents, country: input.country };
}

export function validatePage({ page = 1, size } = {}, limits) {
  const wanted = Number(size ?? limits.pageSize);
  return {
    page: Math.max(1, Number(page) || 1),
    size: Math.min(limits.maxPageSize, Math.max(1, wanted || limits.pageSize)),
  };
}
