import { invalid } from './errors.js';

// Checks a new searchEntry before it is saved. Collects every problem, so the caller can fix them in one go.
export function validateSearchEntry(input = {}) {
  const problems = [];
  if (typeof input.productId !== 'string' || input.productId.length === 0 || input.productId.length > 40) problems.push('productId must be 1 to 40 characters');
  if (typeof input.words !== 'string' || input.words.length === 0 || input.words.length > 400) problems.push('words must be 1 to 400 characters');
  if (typeof input.rank !== 'number' || input.rank < 0 || input.rank > 1000) problems.push('rank must be a number from 0 to 1000');
  if (problems.length > 0) throw invalid(problems);
  return { productId: input.productId, words: input.words, rank: input.rank };
}

export function validatePage({ page = 1, size } = {}, limits) {
  const wanted = Number(size ?? limits.pageSize);
  return {
    page: Math.max(1, Number(page) || 1),
    size: Math.min(limits.maxPageSize, Math.max(1, wanted || limits.pageSize)),
  };
}
