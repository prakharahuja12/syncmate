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

  const tier = getPoolTier(selectedPool.joinedCount);
  const minsLeft = minutesUntil(clockMinutes, selectedPool.cutoffMinutes);
  const progressPct = Math.min(100, Math.round((selectedPool.joinedCount / 20) * 100));

  return (
    <div className="space-y-4">
      <div>
        <div className="text-xs font-semibold text-orange-700 uppercase tracking-wide">
          {selectedPool.hostelName} · {selectedPool.restaurantName}
        </div>
        <h1 className="text-xl font-bold text-slate-900">{selectedPool.title}</h1>
      </div>

      {/* AI Nudge Banner */}
      <div className="rounded-xl border border-orange-200 bg-orange-50 p-3 text-xs text-orange-950">
        <span className="font-bold">AI Nudge:</span> {selectedPool.joinedCount} people in{' '}
        {selectedPool.hostelName} are ordering. Join in {minsLeft} mins to save ₹60!
      </div>

      {/* Tier Progress Meter */}
      <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-slate-800">
            {selectedPool.joinedCount} orders joined
          </span>
          <span className="font-bold text-emerald-700">
            {tier.discountPercent > 0
              ? `${tier.discountPercent}% off + ₹0 fees unlocked`
              : `${tier.ordersToNextTier} more for 15% off + ₹0 fees`}
          </span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-orange-500 transition-all"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px] text-slate-500 font-medium">
          <span>10 orders (15%)</span>
          <span>15 orders (20%)</span>
          <span>20 orders (25%)</span>
        </div>
      </div>

      {/* Curated Menu Picker */}
      <div className="space-y-2">
        <h2 className="text-sm font-bold text-slate-800">Curated All-In Meals</h2>
        {menuItems.map((item) => {
          const isSelected = item.id === selectedItemId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectItem(item.id)}
              className={`w-full text-left rounded-xl border p-3 ${
                isSelected ? 'border-orange-500 bg-orange-50/70' : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-900">{item.name}</span>
                <span className="text-sm font-extrabold text-slate-900">
                  {formatRupees(item.pricePaise)}
                </span>
              </div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-slate-600">{item.description}</span>
                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                  {item.tag}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => void joinSelectedPool()}
        className="w-full rounded-xl bg-orange-500 py-3 text-sm font-bold text-slate-950 hover:bg-orange-400"
      >
        {hasJoinedPool ? 'Update Pool Order →' : 'Join Pool & Lock 15% Off →'}
      </button>
    </div>
  );
}
