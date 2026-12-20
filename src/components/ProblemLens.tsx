import { useAppStore, type ProblemId } from '../state/appStore';

const PROBLEMS: { id: ProblemId; title: string; detail: string }[] = [
  {
    id: 'P1',
    title: 'Solo carts & low AOV',
    detail: 'Swiggy Hostel Drop pools orders for 15–25% off & ₹0 fees.',
  },
  {
    id: 'P2',
    title: 'Gate bottleneck (last 100m)',
    detail: 'Heated Gate Lockers & Student Runners with OTP pickup.',
  },
  {
    id: 'P3',
    title: 'Fees & mess fatigue',
    detail: 'Campus Pass + all-in ₹99/₹149 meals with Skip-the-Mess credits.',
  },
];

export function ProblemLens() {
  const { activeProblems } = useAppStore();

  return (
    <section
      aria-label="Problem Lens"
      className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-3"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300">Problem Lens</h2>
        <span className="text-xs text-slate-400">Active: {activeProblems.join(', ')}</span>
      </div>
      <ul className="space-y-2">
        {PROBLEMS.map((p) => {
          const isActive = activeProblems.includes(p.id);
          return (
            <li
              key={p.id}
              className={`rounded-lg border p-3 transition-colors ${
                isActive
                  ? 'border-orange-500 bg-orange-500/15 text-white'
                  : 'border-slate-800 bg-slate-950/60 text-slate-400'
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`rounded px-2 py-0.5 text-xs font-bold ${
                    isActive ? 'bg-orange-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {p.id}
                </span>
                <span className="text-sm font-semibold">{p.title}</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed opacity-90">{p.detail}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
