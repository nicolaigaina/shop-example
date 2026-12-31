// Email: we have your order.
export const orderPlaced = ({ name, orderId }) => ({
  subject: `We have your order ${orderId}`,
  text: `Hi ${name}, thank you! We are packing your order now and will write again when it leaves.`,
});
