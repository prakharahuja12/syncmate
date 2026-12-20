export type PoolStatus = 'OPEN' | 'EXTENDED' | 'DISPATCHED';

export interface HostelPool {
  id: string;
  title: string;
  hostelName: string;
  restaurantId: string;
  restaurantName: string;
  cutoffMinutes: number;
  joinedCount: number;
  extendedOnce: boolean;
  status: PoolStatus;
}

export const MIN_POOL_THRESHOLD = 10;
export const EXTENSION_MINUTES = 10;

/**
 * Evaluate pool state at the current simulated clock time.
 * If <10 orders at cutoff, extends once by 10 minutes, then dispatches at lower tier.
 */
export function evaluatePoolAtTime(pool: HostelPool, nowMinutes: number): HostelPool {
  if (pool.status === 'DISPATCHED' || nowMinutes < pool.cutoffMinutes) {
    return pool;
  }

  if (pool.joinedCount >= MIN_POOL_THRESHOLD) {
    return {
      ...pool,
      status: 'DISPATCHED',
    };
  }

  if (!pool.extendedOnce) {
    return {
      ...pool,
      cutoffMinutes: pool.cutoffMinutes + EXTENSION_MINUTES,
      extendedOnce: true,
      status: 'EXTENDED',
    };
  }

  return {
    ...pool,
    status: 'DISPATCHED',
  };
}
