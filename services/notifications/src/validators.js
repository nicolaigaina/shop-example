import { invalid } from './errors.js';

// Checks a new message before it is saved. Collects every problem, so the caller can fix them in one go.
export function validateMessage(input = {}) {
  const problems = [];
  if (typeof input.to !== 'string' || input.to.length === 0 || input.to.length > 120) problems.push('to must be 1 to 120 characters');
  if (typeof input.template !== 'string' || input.template.length === 0 || input.template.length > 40) problems.push('template must be 1 to 40 characters');
  if (typeof input.attempts !== 'number' || input.attempts < 0 || input.attempts > 10) problems.push('attempts must be a number from 0 to 10');
  if (problems.length > 0) throw invalid(problems);
  return { to: input.to, template: input.template, attempts: input.attempts };
}

export function validatePage({ page = 1, size } = {}, limits) {
  const wanted = Number(size ?? limits.pageSize);
  return {
    page: Math.max(1, Number(page) || 1),
    size: Math.min(limits.maxPageSize, Math.max(1, wanted || limits.pageSize)),
  };
}
