// Every movement of money, in and out. Lines are only ever added, never changed.
export function createLedger() {
  const lines = [];
  return {
    add(line) {
      const written = Object.freeze({ ...line, at: new Date().toISOString() });
      lines.push(written);
      return written;
    },
    reversedFor(chargeId) {
      return lines.filter((l) => l.chargeId === chargeId && l.type === 'reversal').reduce((sum, l) => sum + l.amountCents, 0);
    },
    all: () => [...lines],
  };
}
