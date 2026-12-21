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
        <h1 className="text-xl font-extrabold text-[#16181d]">Your Campus Savings</h1>
        <p className="text-xs text-[#5e636e]">
          All three campus bottlenecks solved in one hostel drop.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        <div className="rounded-2xl border border-[#1ba672]/40 bg-[#1ba672]/10 p-4">
          <div className="text-xs font-extrabold uppercase tracking-wide text-[#117a53]">
            Money Saved (P1 + P3)
          </div>
          <div className="text-3xl font-black text-[#117a53] mt-0.5">
            {formatRupees(breakdown.savingsPaise)}
          </div>
          <div className="text-xs font-semibold text-[#117a53] mt-1">
            {breakdown.discountPercent}% pool discount + ₹0 delivery &amp; platform fees
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs">
            <div className="text-xs font-bold text-[#5e636e]">Walk Avoided (P2)</div>
            <div className="text-xl font-black text-[#16181d] mt-0.5">1.4 km</div>
            <div className="text-[11px] text-[#5e636e]">Gate-to-hostel round trip</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs">
            <div className="text-xs font-bold text-[#5e636e]">Time Saved (P2)</div>
            <div className="text-xl font-black text-[#16181d] mt-0.5">18 mins</div>
            <div className="text-[11px] text-[#5e636e]">Hot locker / runner pickup</div>
          </div>
        </div>

        {/* Retention & Habit Loop Highlight */}
        <div className="rounded-2xl border border-[#fc8019]/30 bg-[#fc8019]/10 p-3.5 flex items-center justify-between">
          <div>
            <div className="text-xs font-extrabold text-[#c95b00]">Skip-the-Mess Streak</div>
            <div className="text-[11px] text-[#5e636e]">
              4 drops this week · habit loop builds repeat AOV
            </div>
          </div>
          <span className="rounded-full bg-[#ffe11b] px-2.5 py-1 text-xs font-black text-[#16181d]">
            4x 🔥
          </span>
        </div>
      </div>

      <div className="space-y-2 pt-1">
        <button
          type="button"
          onClick={() => setScreen('S8')}
          className="w-full rounded-xl bg-[#fc8019] py-3 text-sm font-extrabold text-white shadow-sm hover:bg-[#e66a06]"
        >
          Open Swiggy Ops Dashboard (S8) →
        </button>
        <button
          type="button"
          onClick={resetDemo}
          className="w-full rounded-xl border border-slate-300 bg-white py-2.5 text-xs font-extrabold text-[#16181d] hover:bg-slate-50"
        >
          Reset Demo to 7:48 PM
        </button>
      </div>
    </div>
  );
}
