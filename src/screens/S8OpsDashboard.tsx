import { formatRupees } from '../domain/money';
import { calculateBatchEconomics } from '../domain/pricing';
import { useAppStore } from '../state/appStore';

export function S8OpsDashboard() {
  const { tripCostPaise, setTripCostPaise, setScreen } = useAppStore();
  const batchOrders = 14;
  const econ = calculateBatchEconomics(batchOrders, tripCostPaise);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Swiggy Ops Dashboard</h1>
        <p className="text-sm text-slate-600">
          One batch, one rider, cost per order falls below ₹10.
        </p>
      </div>

      <div className="rounded-xl bg-slate-900 text-white p-4 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Hostel 4 · 8 PM Dinner Drop</span>
          <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-bold text-emerald-300">
            1 Rider
          </span>
        </div>
        <div className="text-2xl font-black text-orange-400">{econ.orderCount} Orders · 1 Rider</div>
        <div className="text-xs text-slate-300">
          Restaurant receives consolidated batch 30 minutes ahead of dispatch.
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
          <div className="text-xs font-semibold text-slate-500">Solo Cost / Order</div>
          <div className="text-xl font-black text-slate-700 mt-0.5">
            {formatRupees(econ.soloCostPerOrderPaise)}
          </div>
          <div className="text-[11px] text-slate-500">Typical ₹35–₹45</div>
        </div>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3.5">
          <div className="text-xs font-semibold text-emerald-800">Batched Cost / Order</div>
          <div className="text-xl font-black text-emerald-950 mt-0.5">
            {formatRupees(econ.batchedCostPerOrderPaise)}
          </div>
          <div className="text-[11px] font-semibold text-emerald-700">Under ₹10 target</div>
        </div>
      </div>

      <label className="block rounded-xl border border-slate-200 bg-white p-3.5 text-xs font-semibold text-slate-700">
        Editable Rider Trip Cost (Rupees):{' '}
        <span className="font-mono text-slate-900">{formatRupees(tripCostPaise)}</span>
        <input
          type="range"
          min={6000}
          max={14000}
          step={500}
          value={tripCostPaise}
          onChange={(e) => setTripCostPaise(Number(e.target.value))}
          className="mt-2 w-full accent-orange-500"
        />
      </label>

      <button
        type="button"
        onClick={() => setScreen('S1')}
        className="w-full rounded-xl border border-slate-300 bg-white py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
      >
        ← Back to Start (S1)
      </button>
    </div>
  );
}
