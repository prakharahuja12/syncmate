import { formatClockTime } from '../domain/clock';
import { useAppStore, type ScreenId } from '../state/appStore';

const SCREENS: { id: ScreenId; label: string }[] = [
  { id: 'S1', label: 'S1 Pass' },
  { id: 'S2', label: 'S2 Pools' },
  { id: 'S3', label: 'S3 Detail' },
  { id: 'S4', label: 'S4 Pay' },
  { id: 'S5', label: 'S5 Handoff' },
  { id: 'S6', label: 'S6 Track' },
  { id: 'S7', label: 'S7 Saved' },
  { id: 'S8', label: 'S8 Ops' },
];

export function DemoControls() {
  const {
    screen,
    setScreen,
    clockMinutes,
    clockSpeed,
    setClockSpeed,
    jumpToCutoff,
    reducedMotion,
    setReducedMotion,
    resetDemo,
    selectedPool,
  } = useAppStore();

  return (
    <section
      aria-label="Demo Controls"
      className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-3"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300">
            Demo Controls
          </h2>
          <p className="text-xs text-slate-400">
            Clock: <span className="font-mono font-semibold text-white">{formatClockTime(clockMinutes)}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={resetDemo}
          className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700 focus:outline-2 focus:outline-orange-400"
        >
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setClockSpeed(clockSpeed === 1 ? 30 : 1)}
          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold border ${
            clockSpeed === 30
              ? 'border-orange-500 bg-orange-500/20 text-orange-300'
              : 'border-slate-700 bg-slate-800 text-slate-200'
          }`}
        >
          Speed: x{clockSpeed}
        </button>
        <button
          type="button"
          onClick={jumpToCutoff}
          className="rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-orange-400 focus:outline-2 focus:outline-white"
        >
          Jump to cutoff ({formatClockTime(selectedPool.cutoffMinutes)})
        </button>
      </div>

      <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
        <input
          type="checkbox"
          checked={reducedMotion}
          onChange={(e) => setReducedMotion(e.target.checked)}
          className="rounded border-slate-600 accent-orange-500"
        />
        Reduced motion
      </label>

      <div className="pt-2 border-t border-slate-800">
        <div className="text-xs font-semibold text-slate-400 mb-1.5">Screens</div>
        <div className="grid grid-cols-4 gap-1.5">
          {SCREENS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setScreen(s.id)}
              className={`rounded px-2 py-1 text-xs font-medium ${
                screen === s.id
                  ? 'bg-orange-500 text-slate-950 font-bold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
