import { invalid } from './errors.js';

// Checks a new coupon before it is saved. Collects every problem, so the caller can fix them in one go.
export function validateCoupon(input = {}) {
  const problems = [];
  if (typeof input.code !== 'string' || input.code.length === 0 || input.code.length > 20) problems.push('code must be 1 to 20 characters');
  if (typeof input.percentOff !== 'number' || input.percentOff < 0 || input.percentOff > 90) problems.push('percentOff must be a number from 0 to 90');
  if (typeof input.usesLeft !== 'number' || input.usesLeft < 0 || input.usesLeft > 100000) problems.push('usesLeft must be a number from 0 to 100000');
  if (problems.length > 0) throw invalid(problems);
  return { code: input.code, percentOff: input.percentOff, usesLeft: input.usesLeft };
}

export function validatePage({ page = 1, size } = {}, limits) {
  const wanted = Number(size ?? limits.pageSize);
  return {
    page: Math.max(1, Number(page) || 1),
    size: Math.min(limits.maxPageSize, Math.max(1, wanted || limits.pageSize)),
  };
}
