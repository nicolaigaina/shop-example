// Money is always whole cents, never a number with a comma.
export const format = (cents, currency) => `${(cents / 100).toFixed(2)} ${currency}`;
