// The share of orders whose money went back, for the monthly report.
export function refundRate({ orders, refunds }) {
  if (orders === 0) return 0;
  return Math.round((refunds / orders) * 1000) / 10;
}
