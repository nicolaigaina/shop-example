// Money is always whole cents, never a number with a comma.
export const format = (cents, currency) => new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(cents / 100);
