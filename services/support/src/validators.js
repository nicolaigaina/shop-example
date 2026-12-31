import { invalid } from './errors.js';

// Checks a new ticket before it is saved. Collects every problem, so the caller can fix them in one go.
export function validateTicket(input = {}) {
  const problems = [];
  if (typeof input.customerId !== 'string' || input.customerId.length === 0 || input.customerId.length > 40) problems.push('customerId must be 1 to 40 characters');
  if (typeof input.subject !== 'string' || input.subject.length === 0 || input.subject.length > 160) problems.push('subject must be 1 to 160 characters');
  if (typeof input.priority !== 'number' || input.priority < 0 || input.priority > 4) problems.push('priority must be a number from 0 to 4');
  if (problems.length > 0) throw invalid(problems);
  return { customerId: input.customerId, subject: input.subject, priority: input.priority };
}

export function validatePage({ page = 1, size } = {}, limits) {
  const wanted = Number(size ?? limits.pageSize);
  return {
    page: Math.max(1, Number(page) || 1),
    size: Math.min(limits.maxPageSize, Math.max(1, wanted || limits.pageSize)),
  };
}
