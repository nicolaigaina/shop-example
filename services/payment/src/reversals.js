import { ChargeError, notFound } from './errors.js';

// Sends money back to the customer. The bank calls this a reversal; the shop's customers call it a refund.
// A charge can be given back in parts, but never more than was paid.
export function createReversals({ repository, provider, ledger, bus }) {
  return {
    async reverse(chargeId, amountCents, reason) {
      const charge = await repository.find(chargeId);
      if (!charge) throw notFound(chargeId);
      if (charge.state !== 'captured') throw new ChargeError('Only a captured charge can be reversed', 409);

      const already = ledger.reversedFor(chargeId);
      const left = charge.amountCents - already;
      if (!Number.isInteger(amountCents) || amountCents <= 0 || amountCents > left) {
        throw new ChargeError(`Can give back at most ${left} cents`, 422, { left });
      }

      // Written down before the bank is asked, so two requests at once can never pay twice.
      const line = ledger.add({ chargeId, type: 'reversal', amountCents, reason });
      const receipt = await provider.sendBack({ chargeId, amountCents, currency: charge.currency }).catch((error) => {
        ledger.add({ chargeId, type: 'reversal', amountCents: -amountCents, reason: 'the bank said no', undoes: line.at });
        throw error;
      });
      await bus.publish('payment.reversal.done', { chargeId, orderId: charge.orderId, amountCents });
      return { chargeId, amountCents, left: left - amountCents, receipt: receipt.id };
    },
  };
}
