import { formatRupees } from '../domain/money';
import { calculateOrderBreakdown } from '../domain/pricing';
import { useAppStore } from '../state/appStore';

export function S7Savings() {
  const { selectedItem, selectedPool, useSkipMessCredit, setScreen, resetDemo } = useAppStore();

  const breakdown = calculateOrderBreakdown({
    mealPricePaise: selectedItem.pricePaise,
    poolOrderCount: selectedPool.joinedCount,
    useSkipMessCredit,
  });

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Your Campus Savings</h1>
        <p className="text-sm text-slate-600">
          All three campus bottlenecks solved in one hostel drop.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
            Money Saved (P1 + P3)
          </div>
          <div className="text-2xl font-black text-emerald-950 mt-0.5">
            {formatRupees(breakdown.savingsPaise)}
          </div>
          <div className="text-xs text-emerald-800 mt-1">
            {breakdown.discountPercent}% pool discount + ₹0 delivery &amp; platform fees
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="text-xs font-semibold text-slate-500">Walk Avoided (P2)</div>
            <div className="text-xl font-black text-slate-900 mt-0.5">1.4 km</div>
            <div className="text-[11px] text-slate-600">Gate-to-hostel round trip</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="text-xs font-semibold text-slate-500">Time Saved (P2)</div>
            <div className="text-xl font-black text-slate-900 mt-0.5">18 mins</div>
            <div className="text-[11px] text-slate-600">Hot locker / runner pickup</div>
          </div>
        </div>
      </div>

      <div className="space-y-2 pt-1">
        <button
          type="button"
          onClick={() => setScreen('S8')}
          className="w-full rounded-xl bg-orange-500 py-3 text-sm font-bold text-slate-950 hover:bg-orange-400"
        >
          Open Swiggy Ops Dashboard (S8) →
        </button>
        <button
          type="button"
          onClick={resetDemo}
          className="w-full rounded-xl border border-slate-300 bg-white py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          Reset Demo to 7:48 PM
        </button>
      </div>
    </div>
  );
}
