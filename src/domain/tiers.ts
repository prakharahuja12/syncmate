export interface PoolTier {
  discountPercent: 0 | 15 | 20 | 25;
  freeFees: boolean;
  nextTierThreshold: number | null;
  ordersToNextTier: number;
}

/**
 * Compute pool discount tier from total joined order count.
 * 10+ => 15% off + ₹0 fees; 15+ => 20% off; 20+ => 25% off.
 */
export function getPoolTier(orderCount: number): PoolTier {
  if (orderCount >= 20) {
    return {
      discountPercent: 25,
      freeFees: true,
      nextTierThreshold: null,
      ordersToNextTier: 0,
    };
  }
  if (orderCount >= 15) {
    return {
      discountPercent: 20,
      freeFees: true,
      nextTierThreshold: 20,
      ordersToNextTier: 20 - orderCount,
    };
  }
  if (orderCount >= 10) {
    return {
      discountPercent: 15,
      freeFees: true,
      nextTierThreshold: 15,
      ordersToNextTier: 15 - orderCount,
    };
  }
  return {
    discountPercent: 0,
    freeFees: false,
    nextTierThreshold: 10,
    ordersToNextTier: 10 - orderCount,
  };
}
