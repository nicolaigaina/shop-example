// Email: the money is on its way back. Sent when 'payment.reversal.done' arrives.
export const refundSent = ({ name, amount }) => ({
  subject: 'Your refund is on its way',
  text: `Hi ${name}, we have sent ${amount} back to you. It can take a few days until your bank shows it.`,
});
