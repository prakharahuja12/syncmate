import { describe, expect, it } from 'vitest';
import { formatRupees } from './money';

describe('formatRupees', () => {
  it('formats whole rupee amounts without decimals', () => {
    expect(formatRupees(14900)).toBe('₹149');
    expect(formatRupees(0)).toBe('₹0');
  });

  it('formats fractional paise amounts with two decimals', () => {
    expect(formatRupees(9950)).toBe('₹99.50');
    expect(formatRupees(105)).toBe('₹1.05');
  });

  it('throws on non-integer paise', () => {
    expect(() => formatRupees(149.5)).toThrow();
  });
});
