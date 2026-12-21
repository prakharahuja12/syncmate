import { useState } from 'react';
import { minutesUntil } from '../domain/clock';
import { formatRupees } from '../domain/money';
import { getPoolTier } from '../domain/tiers';
import { useAppStore } from '../state/appStore';

export function S3PoolDetail() {
  const {
    selectedPool,
    clockMinutes,
    menuItems,
    selectedItemId,
    selectItem,
    joinSelectedPool,
    hasJoinedPool,
  } = useAppStore();

  const [vegOnly, setVegOnly] = useState(false);

  const tier = getPoolTier(selectedPool.joinedCount);
  const minsLeft = minutesUntil(clockMinutes, selectedPool.cutoffMinutes);
  const progressPct = Math.min(100, Math.round((selectedPool.joinedCount / 20) * 100));
  const visibleItems = vegOnly ? menuItems.filter((m) => m.isVeg) : menuItems;

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="text-[11px] font-extrabold text-[#fc8019] uppercase tracking-wide">
            {selectedPool.hostelName} · {selectedPool.restaurantName}
          </div>
          <h1 className="text-xl font-extrabold text-[#16181d]">{selectedPool.title}</h1>
        </div>
        <button
          type="button"
          onClick={() => setVegOnly((v) => !v)}
          className={`rounded-lg border px-2.5 py-1 text-[11px] font-extrabold ${
            vegOnly
              ? 'border-[#1ba672] bg-[#1ba672]/12 text-[#117a53]'
              : 'border-slate-300 bg-white text-[#5e636e]'
          }`}
        >
          VEG {vegOnly ? 'ON' : 'ALL'}
        </button>
      </div>

      {/* AI Nudge Banner */}
      <div className="rounded-xl border border-[#fc8019]/30 bg-[#fc8019]/10 p-3 text-xs text-[#16181d]">
        <span className="font-extrabold text-[#c95b00]">AI Nudge:</span> {selectedPool.joinedCount}{' '}
        people in {selectedPool.hostelName} are ordering. Join in {minsLeft} mins to save ₹60!
      </div>

      {/* Tier Progress Meter */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-2 shadow-2xs">
        <div className="flex items-center justify-between text-xs">
          <span className="font-extrabold text-[#16181d]">
            {selectedPool.joinedCount} orders joined
          </span>
          <span className="font-extrabold text-[#1ba672]">
            {tier.discountPercent > 0
              ? `${tier.discountPercent}% off + ₹0 fees unlocked`
              : `${tier.ordersToNextTier} more for 15% off + ₹0 fees`}
          </span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-[#fc8019] transition-all"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px] text-[#5e636e] font-semibold">
          <span>10 orders (15%)</span>
          <span>15 orders (20%)</span>
          <span>20 orders (25%)</span>
        </div>
      </div>

      {/* Swiggy 99 Store & Curated Menu Picker */}
      <div className="rounded-2xl bg-[#f3f5ff] border border-indigo-100 p-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-[#16181d]">99 Store &amp; All-In Meals</h2>
          <span className="text-[11px] font-bold text-[#1ba672]">No hidden fees</span>
        </div>

        <div className="space-y-2">
          {visibleItems.map((item) => {
            const isSelected = item.id === selectedItemId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectItem(item.id)}
                className={`w-full text-left rounded-xl border p-3 bg-white transition-colors ${
                  isSelected ? 'border-[#1ba672] ring-2 ring-[#1ba672]/20' : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-2.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f8f9fb] text-2xl border border-slate-100">
                      {item.emoji}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-xs border text-[8px] font-black ${
                            item.isVeg
                              ? 'border-[#1ba672] text-[#1ba672]'
                              : 'border-rose-600 text-rose-600'
                          }`}
                          aria-label={item.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
                        >
                          ●
                        </span>
                        {item.isBestseller && (
                          <span className="text-[10px] font-extrabold text-[#fc8019]">
                            ★ Bestseller
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-extrabold text-[#16181d] mt-0.5">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-[#5e636e]">{item.description}</div>
                      <div className="mt-1.5 flex items-center gap-2">
                        <span className="text-[11px] text-slate-400 line-through">
                          {formatRupees(item.originalPricePaise)}
                        </span>
                        <span className="rounded bg-[#ffe11b] px-1.5 py-0.5 text-xs font-black text-[#16181d]">
                          {formatRupees(item.pricePaise)}
                        </span>
                        <span className="text-[11px] font-bold text-[#1ba672]">
                          ★ {item.rating} ({item.ratingCount})
                        </span>
                      </div>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-lg border px-2.5 py-1 text-xs font-black ${
                      isSelected
                        ? 'border-[#1ba672] bg-[#1ba672] text-white'
                        : 'border-[#1ba672] bg-white text-[#1ba672]'
                    }`}
                  >
                    {isSelected ? 'ADDED ✓' : 'ADD +'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={() => void joinSelectedPool()}
        className="w-full rounded-xl bg-[#fc8019] py-3 text-sm font-extrabold text-white shadow-sm hover:bg-[#e66a06]"
      >
        {hasJoinedPool ? 'Update Pool Order →' : 'Join Pool & Lock 15% Off →'}
      </button>
    </div>
  );
}
