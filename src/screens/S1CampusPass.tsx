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
      <div>
        <h1 className="text-xl font-bold text-slate-900">Campus Pass &amp; Skip-the-Mess</h1>
        <p className="text-sm text-slate-600">
          Zero surprise fees. Verify your college ID once for all-in ₹99/₹149 meals.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-3">
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
          College ID Number
          <input
            type="text"
            value={collegeId}
            onChange={(e) => setCollegeId(e.target.value)}
            placeholder="e.g. 23CS0418"
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base font-mono text-slate-900 focus:border-orange-500 focus:outline-none"
          />
        </label>

        <div className="space-y-2">
          {plans.map((plan) => (
            <button
              key={plan.id}
              type="button"
              onClick={() => setPassPlan(plan.id)}
              className={`w-full text-left rounded-lg border p-3 ${
                passPlan === plan.id
                  ? 'border-orange-500 bg-orange-50'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">{plan.title}</span>
                <span className="text-xs font-bold text-orange-700">{plan.price}</span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">{plan.desc}</p>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleVerify}
          disabled={verifying || collegeId.trim().length < 6}
          className="w-full rounded-xl bg-orange-500 py-2.5 text-sm font-bold text-slate-950 hover:bg-orange-400 disabled:opacity-50"
        >
          {verifying ? 'Verifying College ID...' : isVerified ? 'Re-verify College ID' : 'Verify College ID'}
        </button>
      </div>

      {isVerified && (
        <div className="rounded-xl bg-slate-900 text-white p-4 space-y-3 shadow-md">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-emerald-500/20 border border-emerald-400/50 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
              ✓ Verified Student · {collegeId}
            </span>
            <span className="text-xs text-orange-300 font-semibold">Hostel 4</span>
          </div>
          <div>
            <div className="text-xs text-slate-400">Active Plan</div>
            <div className="text-base font-bold">
              {passPlan === 'SKIP_MESS_10' ? 'Skip-the-Mess 10-Meal Pack' : 'Swiggy Campus Pass'}
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-slate-800 pt-2.5">
            <div>
              <div className="text-xs text-slate-400">Skip-the-Mess Credits</div>
              <div className="text-lg font-extrabold text-orange-400">{skipMessCredits} meals left</div>
            </div>
            <button
              type="button"
              onClick={() => setScreen('S2')}
              className="rounded-lg bg-orange-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-orange-400"
            >
              Browse Hostel Pools →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
