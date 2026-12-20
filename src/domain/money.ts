/**
 * Format integer paise as Indian Rupees without unnecessary trailing .00.
 */
export function formatRupees(paise: number): string {
  if (!Number.isInteger(paise)) {
    throw new Error(`Money must be integer paise, received: ${paise}`);
  }
  const sign = paise < 0 ? '-' : '';
  const abs = Math.abs(paise);
  const rupees = Math.floor(abs / 100);
  const remPaise = abs % 100;
  if (remPaise === 0) {
    return `${sign}₹${rupees}`;
  }
  return `${sign}₹${rupees}.${String(remPaise).padStart(2, '0')}`;
}
