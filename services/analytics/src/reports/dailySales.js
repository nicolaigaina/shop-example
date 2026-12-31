// Sales of a day, summed by currency.
export function dailySales(charges) {
  const totals = {};
  for (const { currency, amountCents } of charges) totals[currency] = (totals[currency] ?? 0) + amountCents;
  return totals;
}
