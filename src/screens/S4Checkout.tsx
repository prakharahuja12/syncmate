import { formatRupees } from '../domain/money';
import { calculateOrderBreakdown } from '../domain/pricing';
import { useAppStore } from '../state/appStore';

export function S4Checkout() {
  const {
    selectedPool,
    selectedItem,
    useSkipMessCredit,
    setUseSkipMessCredit,
    skipMessCredits,
    payAndPlaceOrder,
  } = useAppStore();

  const breakdown = calculateOrderBreakdown({
    mealPricePaise: selectedItem.pricePaise,
    poolOrderCount: selectedPool.joinedCount,
    useSkipMessCredit,
  });

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-[#16181d]">Pool Checkout</h1>
        <p className="text-xs text-[#5e636e]">
          Pay only your own share. Zero hidden delivery or platform fees.
        </p>
      </div>

      {/* Skip-the-Mess Credit Toggle */}
      <label className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs cursor-pointer">
        <div>
          <div className="text-sm font-extrabold text-[#16181d]">Use Skip-the-Mess Credit</div>
          <div className="text-xs text-[#5e636e]">{skipMessCredits} meal credits available</div>
        </div>
        <input
          type="checkbox"
          checked={useSkipMessCredit}
          disabled={skipMessCredits <= 0}
          onChange={(e) => setUseSkipMessCredit(e.target.checked)}
          className="h-5 w-5 accent-[#1ba672]"
        />
      </label>

      {/* Swiggy Bill Details Receipt */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5 text-sm shadow-sm">
        <div className="flex items-center gap-2 font-extrabold text-[#16181d] pb-2 border-b border-slate-100">
          <span aria-hidden="true">{selectedItem.emoji}</span>
          <span>{selectedItem.name}</span>
        </div>
        <div className="flex justify-between text-[#5e636e]">
          <span>Meal Price</span>
          <span className="font-semibold text-[#16181d]">
            {formatRupees(breakdown.mealPricePaise)}
          </span>
        </div>
        <div className="flex justify-between text-[#1ba672] font-bold">
          <span>Pool Discount ({breakdown.discountPercent}%)</span>
          <span>-{formatRupees(breakdown.discountPaise)}</span>
        </div>
        <div className="flex justify-between text-[#5e636e]">
          <span>Delivery Fee</span>
          <span className="font-extrabold text-[#1ba672]">
            {formatRupees(breakdown.deliveryFeePaise)}
          </span>
        </div>
        <div className="flex justify-between text-[#5e636e]">
          <span>Platform Fee</span>
          <span className="font-extrabold text-[#1ba672]">
            {formatRupees(breakdown.platformFeePaise)}
          </span>
        </div>
        {breakdown.creditAppliedPaise > 0 && (
          <div className="flex justify-between text-[#fc8019] font-bold">
            <span>Skip-the-Mess Credit</span>
            <span>-{formatRupees(breakdown.creditAppliedPaise)}</span>
          </div>
        )}
        <div className="flex justify-between border-t border-slate-200 pt-2.5 text-base font-black text-[#16181d]">
          <span>Your Share Total</span>
          <span>{formatRupees(breakdown.poolTotalPaise)}</span>
        </div>
      </div>

      {/* Solo vs Pool Compare */}
      <div className="grid grid-cols-2 gap-2.5 text-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-3">
          <div className="text-xs text-[#5e636e] font-semibold">Solo Order</div>
          <div className="text-lg font-bold text-slate-400 line-through">
            {formatRupees(breakdown.soloTotalPaise)}
          </div>
        </div>
        <div className="rounded-2xl border border-[#1ba672]/40 bg-[#1ba672]/10 p-3">
          <div className="text-xs text-[#117a53] font-extrabold">Pool Order</div>
          <div className="text-lg font-black text-[#117a53]">
            {formatRupees(breakdown.poolTotalPaise)}
          </div>
          <div className="text-[11px] font-extrabold text-[#1ba672]">
            You save {formatRupees(breakdown.savingsPaise)}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => void payAndPlaceOrder(breakdown.poolTotalPaise)}
        className="w-full rounded-xl bg-[#1ba672] py-3 text-sm font-extrabold text-white shadow-sm hover:opacity-95"
      >
        Pay {formatRupees(breakdown.poolTotalPaise)} via Mock UPI →
      </button>
    </div>
  );
}
