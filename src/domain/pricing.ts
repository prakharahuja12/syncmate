import { getPoolTier } from './tiers';

/** Illustrative solo order fees in integer paise (₹35 delivery + ₹7 platform). */
export const SOLO_DELIVERY_FEE_PAISE = 3500;
export const SOLO_PLATFORM_FEE_PAISE = 700;
export const DEFAULT_BATCH_TRIP_COST_PAISE = 9000;

export interface OrderPricingInput {
  mealPricePaise: number;
  poolOrderCount: number;
  useSkipMessCredit?: boolean;
}

export interface OrderPricingBreakdown {
  mealPricePaise: number;
  discountPercent: number;
  discountPaise: number;
  deliveryFeePaise: number;
  platformFeePaise: number;
  creditAppliedPaise: number;
  poolTotalPaise: number;
  soloTotalPaise: number;
  savingsPaise: number;
}

export function calculateOrderBreakdown(input: OrderPricingInput): OrderPricingBreakdown {
  const { mealPricePaise, poolOrderCount, useSkipMessCredit = false } = input;
  if (!Number.isInteger(mealPricePaise) || mealPricePaise < 0) {
    throw new Error(`mealPricePaise must be a non-negative integer, got ${mealPricePaise}`);
  }

  const tier = getPoolTier(poolOrderCount);
  const discountPaise = Math.round((mealPricePaise * tier.discountPercent) / 100);
  const discountedMealPaise = mealPricePaise - discountPaise;

  const deliveryFeePaise = tier.freeFees ? 0 : SOLO_DELIVERY_FEE_PAISE;
  const platformFeePaise = tier.freeFees ? 0 : SOLO_PLATFORM_FEE_PAISE;

  const creditAppliedPaise = useSkipMessCredit ? discountedMealPaise : 0;
  const poolTotalPaise = discountedMealPaise - creditAppliedPaise + deliveryFeePaise + platformFeePaise;
  const soloTotalPaise = mealPricePaise + SOLO_DELIVERY_FEE_PAISE + SOLO_PLATFORM_FEE_PAISE;
  const savingsPaise = Math.max(0, soloTotalPaise - poolTotalPaise);

  return {
    mealPricePaise,
    discountPercent: tier.discountPercent,
    discountPaise,
    deliveryFeePaise,
    platformFeePaise,
    creditAppliedPaise,
    poolTotalPaise,
    soloTotalPaise,
    savingsPaise,
  };
}

export interface BatchEconomics {
  orderCount: number;
  tripCostPaise: number;
  batchedCostPerOrderPaise: number;
  soloCostPerOrderPaise: number;
  savingsPerOrderPaise: number;
}

export function calculateBatchEconomics(
  orderCount: number,
  tripCostPaise: number = DEFAULT_BATCH_TRIP_COST_PAISE,
): BatchEconomics {
  if (!Number.isInteger(orderCount) || orderCount <= 0) {
    throw new Error(`orderCount must be a positive integer, got ${orderCount}`);
  }
  const soloCostPerOrderPaise = SOLO_DELIVERY_FEE_PAISE + SOLO_PLATFORM_FEE_PAISE;
  const batchedCostPerOrderPaise = Math.round(tripCostPaise / orderCount);
  return {
    orderCount,
    tripCostPaise,
    batchedCostPerOrderPaise,
    soloCostPerOrderPaise,
    savingsPerOrderPaise: soloCostPerOrderPaise - batchedCostPerOrderPaise,
  };
}
