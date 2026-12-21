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
        <h1 className="text-xl font-extrabold text-[#16181d]">Last-100m Handoff</h1>
        <p className="text-xs text-[#5e636e]">
          Skip the 1.4 km gate walk. Choose how your {selectedPool.hostelName} batch reaches you in
          under 8 mins.
        </p>
      </div>

      {curfewNotice && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs font-bold text-amber-950">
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
              className={`w-full text-left rounded-2xl border p-4 space-y-1 transition-colors ${
                isSelected
                  ? 'border-[#fc8019] bg-[#fc8019]/10 shadow-2xs'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold text-[#16181d]">{opt.label}</span>
                <span className="rounded-full bg-[#1ba672]/15 px-2.5 py-0.5 text-[11px] font-extrabold text-[#117a53]">
                  ~{opt.etaMinutes} min (&lt;8 min)
                </span>
              </div>
              <p className="text-xs text-[#5e636e]">{opt.detail}</p>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => void loadTracking()}
        className="w-full rounded-xl bg-[#fc8019] py-3 text-sm font-extrabold text-white shadow-sm hover:bg-[#e66a06]"
      >
        Confirm Handoff &amp; Track Order →
      </button>
    </div>
  );
}
