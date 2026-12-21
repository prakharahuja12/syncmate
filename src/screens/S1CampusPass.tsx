import { useState } from 'react';
import { formatRupees } from '../domain/money';
import { useAppStore, type PassPlan } from '../state/appStore';

export function S1CampusPass() {
  const {
    collegeId,
    setCollegeId,
    isVerified,
    verifyCollegeId,
    passPlan,
    setPassPlan,
    skipMessCredits,
    reducedMotion,
    setScreen,
  } = useAppStore();
  const [verifying, setVerifying] = useState(false);

  const handleVerify = () => {
    if (collegeId.trim().length < 6) return;
    if (reducedMotion) {
      verifyCollegeId(passPlan);
      return;
    }
    setVerifying(true);
    window.setTimeout(() => {
      verifyCollegeId(passPlan);
      setVerifying(false);
    }, 1200);
  };

  const plans: { id: PassPlan; title: string; price: string; desc: string }[] = [
    {
      id: 'SKIP_MESS_10',
      title: '10-Meal Skip-the-Mess Pack',
      price: `${formatRupees(9900)} / meal`,
      desc: '10 pre-paid credits · ₹0 delivery & platform fees',
    },
    {
      id: 'CAMPUS_PASS',
      title: 'Campus Pass Monthly',
      price: `${formatRupees(19900)} / mo`,
      desc: 'All-in ₹99 & ₹149 curated menus · 4 bonus credits',
    },
  ];

  return (
    <div className="space-y-4">
      {/* Swiggy Bolt-style Plum Hero Banner */}
      <div
        className="rounded-2xl p-4 text-white shadow-md space-y-1.5"
        style={{
          background: 'linear-gradient(135deg, #4b123f 0%, #7c1d4b 100%)',
        }}
      >
        <div className="flex items-center justify-between">
          <span className="text-2xl font-black tracking-tight">
            Campus <span className="text-[#ffe11b]">⚡</span>
          </span>
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-[#ffe11b]">
            99 store · All-In
          </span>
        </div>
        <h1 className="text-base font-bold text-white">Campus Pass &amp; Skip-the-Mess</h1>
        <p className="text-xs text-pink-100/90">
          Fresh, hot &amp; zero surprise fees. Verify your college ID once for ₹99/₹149 meals.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
        <label className="block text-xs font-bold uppercase tracking-wide text-[#5e636e]">
          College ID Number
          <input
            id="college-id-input"
            name="collegeId"
            type="text"
            value={collegeId}
            onChange={(e) => setCollegeId(e.target.value)}
            placeholder="e.g. 23CS0418"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#f8f9fb] px-3 py-2.5 text-base font-mono font-bold text-[#16181d] focus:border-[#fc8019] focus:bg-white focus:outline-none"
          />
        </label>

        <div className="space-y-2">
          {plans.map((plan) => {
            const active = passPlan === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => setPassPlan(plan.id)}
                className={`w-full text-left rounded-xl border p-3 transition-colors ${
                  active
                    ? 'border-[#fc8019] bg-[#fc8019]/8'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#16181d]">{plan.title}</span>
                  <span className="rounded bg-[#ffe11b] px-2 py-0.5 text-xs font-black text-[#16181d]">
                    {plan.price}
                  </span>
                </div>
                <p className="text-xs text-[#5e636e] mt-1">{plan.desc}</p>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleVerify}
          disabled={verifying || collegeId.trim().length < 6}
          className="w-full rounded-xl bg-[#fc8019] py-3 text-sm font-extrabold text-white shadow-sm hover:bg-[#e66a06] disabled:opacity-50"
        >
          {verifying
            ? 'Verifying College ID...'
            : isVerified
              ? 'Re-verify College ID'
              : 'Verify College ID'}
        </button>
      </div>

      {isVerified && (
        <div className="rounded-2xl border border-[#1ba672]/30 bg-white p-4 space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#1ba672]/15 px-2.5 py-1 text-xs font-extrabold text-[#117a53]">
              ✓ Verified Student · {collegeId}
            </span>
            <span className="text-xs font-bold text-[#fc8019]">Hostel 4</span>
          </div>
          <div className="flex items-center justify-between border-t border-slate-100 pt-2.5">
            <div>
              <div className="text-[11px] font-semibold text-[#5e636e]">Skip-the-Mess Credits</div>
              <div className="text-lg font-black text-[#16181d]">{skipMessCredits} meals left</div>
            </div>
            <button
              type="button"
              onClick={() => setScreen('S2')}
              className="rounded-xl bg-[#1ba672] px-4 py-2.5 text-xs font-extrabold text-white hover:opacity-95"
            >
              Browse Hostel Pools →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
