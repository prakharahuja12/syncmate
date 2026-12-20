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
        <h1 className="text-xl font-bold text-slate-900">Pool Checkout</h1>
        <p className="text-sm text-slate-600">
          Pay only your own share. Zero hidden delivery or platform fees.
        </p>
      </div>

      {/* Skip-the-Mess Credit Toggle */}
      <label className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3 cursor-pointer">
        <div>
          <div className="text-sm font-bold text-slate-900">Use Skip-the-Mess Credit</div>
          <div className="text-xs text-slate-600">{skipMessCredits} meal credits available</div>
        </div>
        <input
          type="checkbox"
          checked={useSkipMessCredit}
          disabled={skipMessCredits <= 0}
          onChange={(e) => setUseSkipMessCredit(e.target.checked)}
          className="h-5 w-5 accent-orange-500"
        />
      </label>

      {/* Receipt */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 text-sm">
        <div className="font-bold text-slate-900 pb-1 border-b border-slate-100">
          {selectedItem.name}
        </div>
        <div className="flex justify-between text-slate-700">
          <span>Meal Price</span>
          <span>{formatRupees(breakdown.mealPricePaise)}</span>
        </div>
        <div className="flex justify-between text-emerald-700 font-medium">
          <span>Pool Discount ({breakdown.discountPercent}%)</span>
          <span>-{formatRupees(breakdown.discountPaise)}</span>
        </div>
        <div className="flex justify-between text-slate-700">
          <span>Delivery Fee</span>
          <span className="font-bold text-emerald-700">
            {formatRupees(breakdown.deliveryFeePaise)}
          </span>
        </div>
        <div className="flex justify-between text-slate-700">
          <span>Platform Fee</span>
          <span className="font-bold text-emerald-700">
            {formatRupees(breakdown.platformFeePaise)}
          </span>
        </div>
        {breakdown.creditAppliedPaise > 0 && (
          <div className="flex justify-between text-orange-700 font-medium">
            <span>Skip-the-Mess Credit</span>
            <span>-{formatRupees(breakdown.creditAppliedPaise)}</span>
          </div>
        )}
        <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-extrabold text-slate-900">
          <span>Your Share Total</span>
          <span>{formatRupees(breakdown.poolTotalPaise)}</span>
        </div>
      </div>

      {/* Solo vs Pool Compare */}
      <div className="grid grid-cols-2 gap-2 text-center">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="text-xs text-slate-500 font-medium">Solo Order</div>
          <div className="text-lg font-bold text-slate-500 line-through">
            {formatRupees(breakdown.soloTotalPaise)}
          </div>
        </div>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3">
          <div className="text-xs text-emerald-800 font-semibold">Pool Order</div>
          <div className="text-lg font-extrabold text-emerald-900">
            {formatRupees(breakdown.poolTotalPaise)}
          </div>
          <div className="text-[11px] font-bold text-emerald-700">
            You save {formatRupees(breakdown.savingsPaise)}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => void payAndPlaceOrder(breakdown.poolTotalPaise)}
        className="w-full rounded-xl bg-orange-500 py-3 text-sm font-bold text-slate-950 hover:bg-orange-400"
      >
        Pay {formatRupees(breakdown.poolTotalPaise)} via Mock UPI →
      </button>
    </div>
  );
}
