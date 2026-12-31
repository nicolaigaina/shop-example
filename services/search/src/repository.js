import { randomUUID } from 'node:crypto';

// Keeps searchEntries in memory. In production this is a table called `searchentries`.
export function createRepository(clock = () => new Date()) {
  const rows = new Map();

  return {
    async insert(fields) {
      const now = clock().toISOString();
      const row = { id: randomUUID(), ...fields, state: 'indexed', createdAt: now, updatedAt: now };
      rows.set(row.id, row);
      return { ...row };
    },

    async find(id) {
      const row = rows.get(id);
      return row ? { ...row } : null;
    },

    async update(id, changes) {
      const row = rows.get(id);
      if (!row) return null;
      const next = { ...row, ...changes, id, updatedAt: clock().toISOString() };
      rows.set(id, next);
      return { ...next };
    },

    async list({ page, size, state }) {
      const all = [...rows.values()].filter((row) => !state || row.state === state);
      const from = (page - 1) * size;
      return { total: all.length, items: all.slice(from, from + size).map((row) => ({ ...row })) };
    },

    async byProductId(value) {
      return [...rows.values()].filter((row) => row.productId === value).map((row) => ({ ...row }));
    },
  };
}
