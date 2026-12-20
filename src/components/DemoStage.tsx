import type { ReactNode } from 'react';
import { formatClockTime } from '../domain/clock';
import { useAppStore } from '../state/appStore';
import { DemoControls } from './DemoControls';
import { McpLogPanel } from './McpLogPanel';
import { ProblemLens } from './ProblemLens';

export function DemoStage({ children }: { children: ReactNode }) {
  const { activeProblems, clockMinutes, reducedMotion, screen } = useAppStore();

  return (
    <div
      className={`min-h-screen bg-slate-950 text-slate-100 p-4 lg:p-6 ${
        reducedMotion ? 'motion-reduce' : ''
      }`}
    >
      <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-[320px_390px_1fr] gap-6 items-start">
        <aside className="space-y-4 order-2 lg:order-1">
          <ProblemLens />
          <DemoControls />
        </aside>

        <main
          aria-label="Mobile App Preview"
          className="order-1 lg:order-2 mx-auto w-full max-w-[390px] min-h-[844px] rounded-[28px] border-4 border-slate-800 bg-white text-slate-900 shadow-2xl overflow-hidden flex flex-col"
        >
          <header className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-orange-500 text-xs font-black text-slate-950">
                S
              </span>
              <div>
                <div className="text-sm font-bold leading-tight">Swiggy Campus</div>
                <div className="text-[11px] text-slate-300">
                  {screen} · {formatClockTime(clockMinutes)}
                </div>
              </div>
            </div>
            <span className="rounded-full bg-orange-500/20 border border-orange-400/50 px-2.5 py-0.5 text-xs font-bold text-orange-300">
              Solves {activeProblems.join('+')}
            </span>
          </header>

          <div className="flex-1 overflow-y-auto p-4">{children}</div>
        </main>

        <aside className="order-3">
          <McpLogPanel />
        </aside>
      </div>
    </div>
  );
}
