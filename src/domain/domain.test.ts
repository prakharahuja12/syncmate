import { describe, expect, it } from 'vitest';
import { advanceMinutes, formatClockTime, minutesUntil, SEED_TIME_MINUTES } from './clock';
import { getCurfewNotice, getHandoffOptions, HOSTEL_LOCKOUT_MINUTES, isCurfewActive } from './handoff';
import { evaluatePoolAtTime, type HostelPool } from './pools';
import { calculateBatchEconomics, calculateOrderBreakdown } from './pricing';
import { getPoolTier } from './tiers';

describe('clock', () => {
  it('formats seed time 7:48 PM and advances deterministically', () => {
    expect(formatClockTime(SEED_TIME_MINUTES)).toBe('7:48 PM');
    expect(formatClockTime(advanceMinutes(SEED_TIME_MINUTES, 12))).toBe('8:00 PM');
    expect(minutesUntil(SEED_TIME_MINUTES, 20 * 60)).toBe(12);
    expect(minutesUntil(20 * 60 + 5, 20 * 60)).toBe(0);
  });
});

describe('tiers & pricing boundaries', () => {
  it('handles tier boundaries at 9, 10, 14, 15, 19, 20 orders', () => {
    expect(getPoolTier(9)).toMatchObject({ discountPercent: 0, freeFees: false, ordersToNextTier: 1 });
    expect(getPoolTier(10)).toMatchObject({ discountPercent: 15, freeFees: true, ordersToNextTier: 5 });
    expect(getPoolTier(14)).toMatchObject({ discountPercent: 15, freeFees: true, ordersToNextTier: 1 });
    expect(getPoolTier(15)).toMatchObject({ discountPercent: 20, freeFees: true, ordersToNextTier: 5 });
    expect(getPoolTier(19)).toMatchObject({ discountPercent: 20, freeFees: true, ordersToNextTier: 1 });
    expect(getPoolTier(20)).toMatchObject({ discountPercent: 25, freeFees: true, ordersToNextTier: 0 });
  });

  it('zeroes delivery and platform fees at 10+ orders and rounds paise cleanly', () => {
    const at9 = calculateOrderBreakdown({ mealPricePaise: 9900, poolOrderCount: 9 });
    expect(at9.deliveryFeePaise).toBe(3500);
    expect(at9.platformFeePaise).toBe(700);
    expect(at9.poolTotalPaise).toBe(9900 + 3500 + 700);

    const at10 = calculateOrderBreakdown({ mealPricePaise: 9900, poolOrderCount: 10 });
    expect(at10.discountPaise).toBe(1485); // round(9900 * 0.15)
    expect(at10.deliveryFeePaise).toBe(0);
    expect(at10.platformFeePaise).toBe(0);
    expect(at10.poolTotalPaise).toBe(8415);
    expect(at10.soloTotalPaise).toBe(14100);
    expect(at10.savingsPaise).toBe(5685);
  });

  it('applies Skip-the-Mess credit when requested', () => {
    const withCredit = calculateOrderBreakdown({
      mealPricePaise: 14900,
      poolOrderCount: 10,
      useSkipMessCredit: true,
    });
    expect(withCredit.poolTotalPaise).toBe(0);
    expect(withCredit.creditAppliedPaise).toBe(12665);
  });

  it('computes batch economics under ₹10 per order for 14 orders', () => {
    const econ = calculateBatchEconomics(14);
    expect(econ.batchedCostPerOrderPaise).toBe(643); // ₹6.43
    expect(econ.batchedCostPerOrderPaise).toBeLessThan(1000);
    expect(econ.soloCostPerOrderPaise).toBe(4200);
  });
});

describe('pools extend-once rule', () => {
  const basePool: HostelPool = {
    id: 'pool-dinner-8pm',
    title: '8 PM Dinner Drop',
    hostelName: 'Hostel 4',
    restaurantId: 'rest-campus-bowl',
    restaurantName: 'Campus Bowl Kitchen',
    cutoffMinutes: 20 * 60,
    joinedCount: 8,
    extendedOnce: false,
    status: 'OPEN',
  };

  it('extends once by 10 minutes if <10 orders at cutoff, then dispatches', () => {
    const extended = evaluatePoolAtTime(basePool, 20 * 60);
    expect(extended.status).toBe('EXTENDED');
    expect(extended.extendedOnce).toBe(true);
    expect(extended.cutoffMinutes).toBe(20 * 60 + 10);

    const stillWaiting = evaluatePoolAtTime(extended, 20 * 60 + 5);
    expect(stillWaiting.status).toBe('EXTENDED');

    const dispatched = evaluatePoolAtTime(extended, 20 * 60 + 10);
    expect(dispatched.status).toBe('DISPATCHED');
  });

  it('dispatches immediately at cutoff if >=10 orders', () => {
    const readyPool = { ...basePool, joinedCount: 10 };
    const dispatched = evaluatePoolAtTime(readyPool, 20 * 60);
    expect(dispatched.status).toBe('DISPATCHED');
  });
});

describe('handoff', () => {
  it('provides options under 8 minutes and curfew notice at 10:30 PM', () => {
    const options = getHandoffOptions();
    expect(options.every((o) => o.etaMinutes < 8)).toBe(true);
    expect(isCurfewActive(HOSTEL_LOCKOUT_MINUTES - 1)).toBe(false);
    expect(isCurfewActive(HOSTEL_LOCKOUT_MINUTES)).toBe(true);
    expect(getCurfewNotice(HOSTEL_LOCKOUT_MINUTES)).toContain('10:30 PM');
  });
});
