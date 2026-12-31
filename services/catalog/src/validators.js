import { invalid } from './errors.js';

// Checks a new product before it is saved. Collects every problem, so the caller can fix them in one go.
export function validateProduct(input = {}) {
  const problems = [];
  if (typeof input.title !== 'string' || input.title.length === 0 || input.title.length > 120) problems.push('title must be 1 to 120 characters');
  if (typeof input.priceCents !== 'number' || input.priceCents < 0 || input.priceCents > 5000000) problems.push('priceCents must be a number from 0 to 5000000');
  if (typeof input.sku !== 'string' || input.sku.length === 0 || input.sku.length > 24) problems.push('sku must be 1 to 24 characters');
  if (problems.length > 0) throw invalid(problems);
  return { title: input.title, priceCents: input.priceCents, sku: input.sku };
}

export function validatePage({ page = 1, size } = {}, limits) {
  const wanted = Number(size ?? limits.pageSize);
  return {
    page: Math.max(1, Number(page) || 1),
    size: Math.min(limits.maxPageSize, Math.max(1, wanted || limits.pageSize)),
  };
}
