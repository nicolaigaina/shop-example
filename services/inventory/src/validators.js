import { invalid } from './errors.js';

// Checks a new stockItem before it is saved. Collects every problem, so the caller can fix them in one go.
export function validateStockItem(input = {}) {
  const problems = [];
  if (typeof input.sku !== 'string' || input.sku.length === 0 || input.sku.length > 24) problems.push('sku must be 1 to 24 characters');
  if (typeof input.onHand !== 'number' || input.onHand < 0 || input.onHand > 100000) problems.push('onHand must be a number from 0 to 100000');
  if (typeof input.warehouse !== 'string' || input.warehouse.length === 0 || input.warehouse.length > 40) problems.push('warehouse must be 1 to 40 characters');
  if (problems.length > 0) throw invalid(problems);
  return { sku: input.sku, onHand: input.onHand, warehouse: input.warehouse };
}

export function validatePage({ page = 1, size } = {}, limits) {
  const wanted = Number(size ?? limits.pageSize);
  return {
    page: Math.max(1, Number(page) || 1),
    size: Math.min(limits.maxPageSize, Math.max(1, wanted || limits.pageSize)),
  };
}
