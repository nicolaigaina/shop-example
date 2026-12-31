import { invalid } from './errors.js';

// Checks a new review before it is saved. Collects every problem, so the caller can fix them in one go.
export function validateReview(input = {}) {
  const problems = [];
  if (typeof input.productId !== 'string' || input.productId.length === 0 || input.productId.length > 40) problems.push('productId must be 1 to 40 characters');
  if (typeof input.stars !== 'number' || input.stars < 0 || input.stars > 5) problems.push('stars must be a number from 0 to 5');
  if (typeof input.text !== 'string' || input.text.length === 0 || input.text.length > 2000) problems.push('text must be 1 to 2000 characters');
  if (problems.length > 0) throw invalid(problems);
  return { productId: input.productId, stars: input.stars, text: input.text };
}

export function validatePage({ page = 1, size } = {}, limits) {
  const wanted = Number(size ?? limits.pageSize);
  return {
    page: Math.max(1, Number(page) || 1),
    size: Math.min(limits.maxPageSize, Math.max(1, wanted || limits.pageSize)),
  };
}
