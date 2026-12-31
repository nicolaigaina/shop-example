import { randomUUID } from 'node:crypto';

// Talks to the bank. This one is a stand-in that always says yes; the real one is chosen in production.
export function createProvider() {
  return {
    async capture({ amountCents, currency }) {
      return { id: `cap_${randomUUID()}`, amountCents, currency };
    },
    async sendBack({ chargeId, amountCents, currency }) {
      return { id: `rev_${randomUUID()}`, chargeId, amountCents, currency };
    },
  };
}
