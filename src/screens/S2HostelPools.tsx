import { FOOD_CATEGORIES, SEEDED_MENU_ITEMS } from '../../fixtures/seed';
import { formatClockTime, minutesUntil } from '../domain/clock';
import { formatRupees } from '../domain/money';
import { getPoolTier } from '../domain/tiers';
import { useAppStore } from '../state/appStore';

export function S2HostelPools() {
  const { pools, clockMinutes, selectPool } = useAppStore();
  const preview99Items = SEEDED_MENU_ITEMS.filter((item) => item.pricePaise === 9900).slice(0, 3);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-[#16181d]">Hostel 4 Pools</h1>
        <p className="text-xs text-[#5e636e]">
          Join a scheduled drop with neighbours. 10+ orders unlock 15–25% off &amp; ₹0 fees.
        </p>
      </div>

      {/* What's on your mind? category strip (from Swiggy screenshot) */}
      <div className="space-y-2">
        <h2 className="text-sm font-extrabold text-[#16181d]">What&apos;s on your mind?</h2>
        <div className="grid grid-cols-5 gap-2">
          {FOOD_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col items-center rounded-xl bg-white border border-slate-100 py-2 px-1 shadow-2xs"
            >
              <span className="text-xl" aria-hidden="true">
                {cat.emoji}
              </span>
              <span className="mt-1 text-[11px] font-bold text-[#16181d]">{cat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 99 Store Preview Strip (from Swiggy screenshot) */}
      <div className="rounded-2xl bg-[#f3f5ff] border border-indigo-100 p-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="rounded-md bg-[#16181d] px-1.5 py-0.5 text-xs font-black text-[#ffe11b]">
              99
            </span>
            <span className="text-sm font-extrabold text-[#16181d]">store</span>
          </div>
          <span className="text-[11px] font-bold text-[#1ba672]">✓ Meals at ₹99 + Free Delivery</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {preview99Items.map((item) => (
            <div key={item.id} className="rounded-xl bg-white p-2 border border-slate-100 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-lg" aria-hidden="true">
                  {item.emoji}
                </span>
                <span className="rounded bg-[#ffe11b] px-1.5 py-0.5 text-[11px] font-black text-[#16181d]">
                  {formatRupees(item.pricePaise)}
                </span>
              </div>
              <div className="text-[11px] font-bold text-[#16181d] line-clamp-2 leading-tight">
                {item.name}
              </div>
              <div className="text-[10px] font-semibold text-[#1ba672]">★ {item.rating}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Hostel Pool Cards */}
      <div className="space-y-3">
        {pools.map((pool) => {
          const minsLeft = minutesUntil(clockMinutes, pool.cutoffMinutes);
          const tier = getPoolTier(pool.joinedCount);
          const isDispatched = pool.status === 'DISPATCHED';

          return (
            <div
              key={pool.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-extrabold text-[#16181d]">{pool.title}</h2>
                  <p className="text-xs text-[#5e636e]">
                    {pool.restaurantName} · {pool.hostelName}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                    isDispatched
                      ? 'bg-[#1ba672]/15 text-[#117a53]'
                      : pool.status === 'EXTENDED'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-[#fc8019]/15 text-[#c95b00]'
                  }`}
                >
                  {pool.status}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs bg-[#f8f9fb] rounded-xl px-3 py-2">
                <span>
                  Drop Clock: <strong>{formatClockTime(pool.cutoffMinutes)}</strong>
                </span>
                <span className="font-extrabold text-[#fc8019]">
                  {isDispatched ? 'Cutoff reached' : `${minsLeft} min left`}
                </span>
              </div>

              {isDispatched ? (
                <div className="rounded-xl bg-[#1ba672]/10 border border-[#1ba672]/30 p-2.5 text-xs font-bold text-[#117a53]">
                  1 bag, {pool.joinedCount} students, 1 rider — sent to restaurant!
                </div>
              ) : (
                <div className="flex items-center justify-between text-xs text-[#5e636e]">
                  <span>
                    <strong className="text-[#16181d]">{pool.joinedCount}</strong> of 10 joined for
                    15% off
                  </span>
                  <span className="font-bold text-[#1ba672]">
                    {tier.discountPercent > 0
                      ? `${tier.discountPercent}% off unlocked`
                      : '1 more for 15% off'}
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={() => void selectPool(pool.id)}
                className="w-full rounded-xl bg-[#fc8019] py-2.5 text-sm font-extrabold text-white hover:bg-[#e66a06]"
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
