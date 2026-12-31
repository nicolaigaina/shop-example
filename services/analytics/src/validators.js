import { invalid } from './errors.js';

// Checks a new event before it is saved. Collects every problem, so the caller can fix them in one go.
export function validateEvent(input = {}) {
  const problems = [];
  if (typeof input.name !== 'string' || input.name.length === 0 || input.name.length > 60) problems.push('name must be 1 to 60 characters');
  if (typeof input.source !== 'string' || input.source.length === 0 || input.source.length > 40) problems.push('source must be 1 to 40 characters');
  if (typeof input.value !== 'number' || input.value < 0 || input.value > 9000000) problems.push('value must be a number from 0 to 9000000');
  if (problems.length > 0) throw invalid(problems);
  return { name: input.name, source: input.source, value: input.value };
}

export function validatePage({ page = 1, size } = {}, limits) {
  const wanted = Number(size ?? limits.pageSize);
  return {
    page: Math.max(1, Number(page) || 1),
    size: Math.min(limits.maxPageSize, Math.max(1, wanted || limits.pageSize)),
  };
}
