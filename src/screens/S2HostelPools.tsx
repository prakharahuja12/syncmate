import { formatClockTime, minutesUntil } from '../domain/clock';
import { getPoolTier } from '../domain/tiers';
import { useAppStore } from '../state/appStore';

export function S2HostelPools() {
  const { pools, clockMinutes, selectPool } = useAppStore();

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Hostel 4 Pools</h1>
        <p className="text-sm text-slate-600">
          Join a scheduled drop with neighbours. 10+ orders unlock 15–25% off &amp; ₹0 fees.
        </p>
      </div>

      <div className="space-y-3">
        {pools.map((pool) => {
          const minsLeft = minutesUntil(clockMinutes, pool.cutoffMinutes);
          const tier = getPoolTier(pool.joinedCount);
          const isDispatched = pool.status === 'DISPATCHED';

          return (
            <div
              key={pool.id}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-slate-900">{pool.title}</h2>
                  <p className="text-xs text-slate-600">
                    {pool.restaurantName} · {pool.hostelName}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    isDispatched
                      ? 'bg-emerald-100 text-emerald-800'
                      : pool.status === 'EXTENDED'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-orange-100 text-orange-800'
                  }`}
                >
                  {pool.status}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs bg-slate-50 rounded-lg px-3 py-2">
                <span>
                  Drop Clock: <strong>{formatClockTime(pool.cutoffMinutes)}</strong>
                </span>
                <span className="font-semibold text-orange-700">
                  {isDispatched ? 'Cutoff reached' : `${minsLeft} min left`}
                </span>
              </div>

              {isDispatched ? (
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2.5 text-xs font-semibold text-emerald-900">
                  1 bag, {pool.joinedCount} students, 1 rider — sent to restaurant!
                </div>
              ) : (
                <div className="flex items-center justify-between text-xs text-slate-700">
                  <span>
                    <strong>{pool.joinedCount}</strong> of 10 joined for 15% off
                  </span>
                  <span>
                    {tier.discountPercent > 0 ? `${tier.discountPercent}% off unlocked` : '1 more for 15% off'}
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={() => void selectPool(pool.id)}
                className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
              >
                {isDispatched ? 'View Batch & Checkout →' : 'Pick Meal & Join Pool →'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
