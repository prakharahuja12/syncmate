import { getCurfewNotice, getHandoffOptions } from '../domain/handoff';
import { useAppStore } from '../state/appStore';

export function S5Handoff() {
  const { handoffMethod, setHandoffMethod, clockMinutes, loadTracking, selectedPool } =
    useAppStore();

  const options = getHandoffOptions();
  const curfewNotice = getCurfewNotice(clockMinutes);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Last-100m Handoff</h1>
        <p className="text-sm text-slate-600">
          Skip the 1.4 km gate walk. Choose how your {selectedPool.hostelName} batch reaches you in
          under 8 mins.
        </p>
      </div>

      {curfewNotice && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs font-semibold text-amber-950">
          {curfewNotice}
        </div>
      )}

      <div className="space-y-2.5">
        {options.map((opt) => {
          const isSelected = handoffMethod === opt.method;
          return (
            <button
              key={opt.method}
              type="button"
              onClick={() => setHandoffMethod(opt.method)}
              className={`w-full text-left rounded-xl border p-3.5 space-y-1 ${
                isSelected ? 'border-orange-500 bg-orange-50' : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">{opt.label}</span>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
                  ~{opt.etaMinutes} min (&lt;8 min)
                </span>
              </div>
              <p className="text-xs text-slate-600">{opt.detail}</p>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => void loadTracking()}
        className="w-full rounded-xl bg-orange-500 py-3 text-sm font-bold text-slate-950 hover:bg-orange-400"
      >
        Confirm Handoff &amp; Track Order →
      </button>
    </div>
  );
}
