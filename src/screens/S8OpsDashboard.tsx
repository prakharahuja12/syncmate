import { formatRupees } from '../domain/money';
import { calculateBatchEconomics } from '../domain/pricing';
import { useAppStore } from '../state/appStore';

export function S8OpsDashboard() {
  const { tripCostPaise, setTripCostPaise, setScreen } = useAppStore();
  const batchOrders = 14;
  const econ = calculateBatchEconomics(batchOrders, tripCostPaise);
  const batchAovPaise = batchOrders * 9900;
  const soloMarginPaise = 9900 - econ.soloCostPerOrderPaise - 7500; // ₹99 - ₹42 delivery - ₹75 food cost
  const batchMarginPaise = 9900 - econ.batchedCostPerOrderPaise - 7500;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-[#16181d]">Swiggy Ops Dashboard</h1>
        <p className="text-xs text-[#5e636e]">
          One batch, one rider, cost per order falls below ₹10.
        </p>
      </div>

      <div
        className="rounded-2xl text-white p-4 space-y-2 shadow-md"
        style={{
          background: 'linear-gradient(135deg, #4b123f 0%, #7c1d4b 100%)',
        }}
      >
        <div className="flex items-center justify-between text-xs text-pink-100">
          <span>Hostel 4 · 8 PM Dinner Drop</span>
          <span className="rounded-full bg-[#1ba672] px-2.5 py-0.5 font-extrabold text-white">
            1 Rider
          </span>
        </div>
        <div className="text-2xl font-black text-[#ffe11b]">{econ.orderCount} Orders · 1 Rider</div>
        <div className="text-xs text-pink-100/90">
          Batch AOV: <strong>{formatRupees(batchAovPaise)}</strong> · Restaurant receives batch 30
          min ahead.
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
          <div className="text-xs font-bold text-[#5e636e]">Solo Cost / Order</div>
          <div className="text-xl font-black text-[#5e636e] mt-0.5">
            {formatRupees(econ.soloCostPerOrderPaise)}
          </div>
          <div className="text-[11px] text-rose-600 font-semibold">
            Margin: {formatRupees(soloMarginPaise)}/order
          </div>
        </div>
        <div className="rounded-2xl border border-[#1ba672]/40 bg-[#1ba672]/10 p-3.5">
          <div className="text-xs font-extrabold text-[#117a53]">Batched Cost / Order</div>
          <div className="text-xl font-black text-[#117a53] mt-0.5">
            {formatRupees(econ.batchedCostPerOrderPaise)}
          </div>
          <div className="text-[11px] font-bold text-[#1ba672]">
            Margin: +{formatRupees(batchMarginPaise)}/order
          </div>
        </div>
      </div>

      <label className="block rounded-2xl border border-slate-200 bg-white p-3.5 text-xs font-bold text-[#5e636e]">
        Editable Rider Trip Cost (Rupees):{' '}
        <span className="font-mono text-[#16181d]">{formatRupees(tripCostPaise)}</span>
        <input
          id="trip-cost-slider"
          name="tripCostPaise"
          type="range"
          min={6000}
          max={14000}
          step={500}
          value={tripCostPaise}
          onChange={(e) => setTripCostPaise(Number(e.target.value))}
          className="mt-2 w-full accent-[#fc8019]"
        />
      </label>

      {/* Campus Pilot Feasibility Card (for 70% Business Case / Execution criteria) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-1.5">
        <div className="text-xs font-extrabold uppercase tracking-wide text-[#fc8019]">
          Campus Pilot Rollout Plan
        </div>
        <ul className="text-[11px] text-[#5e636e] space-y-1 list-disc pl-4">
          <li>
            <strong>Phase 1:</strong> Campus MoU + 1 Hostel (Hostel 4) + 1 Heated Gate Locker
          </li>
          <li>
            <strong>Verification:</strong> College ID gate + Skip-the-Mess 10-meal retention pack
          </li>
          <li>
            <strong>Fallback:</strong> &lt;10 orders at cutoff extends once by 10 min automatically
          </li>
        </ul>
      </div>

      <button
        type="button"
        onClick={() => setScreen('S1')}
        className="w-full rounded-xl border border-slate-300 bg-white py-2.5 text-xs font-extrabold text-[#16181d] hover:bg-slate-50"
      >
        ← Back to Start (S1)
      </button>
    </div>
  );
}
