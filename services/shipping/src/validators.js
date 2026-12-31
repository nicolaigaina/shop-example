import { invalid } from './errors.js';

// Checks a new parcel before it is saved. Collects every problem, so the caller can fix them in one go.
export function validateParcel(input = {}) {
  const problems = [];
  if (typeof input.orderId !== 'string' || input.orderId.length === 0 || input.orderId.length > 40) problems.push('orderId must be 1 to 40 characters');
  if (typeof input.weightGrams !== 'number' || input.weightGrams < 0 || input.weightGrams > 60000) problems.push('weightGrams must be a number from 0 to 60000');
  if (typeof input.carrier !== 'string' || input.carrier.length === 0 || input.carrier.length > 30) problems.push('carrier must be 1 to 30 characters');
  if (problems.length > 0) throw invalid(problems);
  return { orderId: input.orderId, weightGrams: input.weightGrams, carrier: input.carrier };
}

export function validatePage({ page = 1, size } = {}, limits) {
  const wanted = Number(size ?? limits.pageSize);
  return {
    page: Math.max(1, Number(page) || 1),
    size: Math.min(limits.maxPageSize, Math.max(1, wanted || limits.pageSize)),
  };
}
