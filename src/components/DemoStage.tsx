import type { ReactNode } from 'react';
import { formatClockTime } from '../domain/clock';
import { useAppStore, type ScreenId } from '../state/appStore';
import { DemoControls } from './DemoControls';
import { McpLogPanel } from './McpLogPanel';
import { ProblemLens } from './ProblemLens';

const NAV_TABS: { label: string; sub: string; target: ScreenId; match: ScreenId[] }[] = [
  { label: 'Pass', sub: 'ID', target: 'S1', match: ['S1'] },
  { label: 'Pools', sub: 'Drop', target: 'S2', match: ['S2', 'S3', 'S4'] },
  { label: 'Bolt', sub: '8 MIN', target: 'S5', match: ['S5', 'S6', 'S7'] },
  { label: 'Ops', sub: 'Batch', target: 'S8', match: ['S8'] },
];

export function DemoStage({ children }: { children: ReactNode }) {
  const { activeProblems, clockMinutes, reducedMotion, screen, setScreen } = useAppStore();

  return (
    <div
      className={`min-h-screen bg-[#111318] text-slate-100 p-4 lg:p-6 ${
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
          className="order-1 lg:order-2 mx-auto w-full max-w-[390px] min-h-[844px] rounded-[32px] border-[6px] border-slate-800 bg-white text-[#16181d] shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Swiggy-styled Mobile Top Bar */}
          <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#fc8019] text-sm font-black text-white shadow-sm">
                S
              </span>
              <div>
                <div className="text-sm font-extrabold text-[#16181d] leading-tight">
                  Hostel 4 · Swiggy
                </div>
                <div className="text-[11px] font-medium text-[#5e636e]">
                  {screen} · {formatClockTime(clockMinutes)}
                </div>
              </div>
            </div>
            <span className="rounded-full bg-[#fc8019]/12 border border-[#fc8019]/40 px-2.5 py-1 text-[11px] font-extrabold text-[#c95b00]">
              Solves {activeProblems.join('+')}
            </span>
          </header>

          <div className="flex-1 overflow-y-auto bg-[#f8f9fb] p-4">{children}</div>

          {/* Swiggy Bottom Navigation Bar */}
          <nav
            aria-label="App Navigation"
            className="bg-white border-t border-slate-200 px-3 py-2 grid grid-cols-4 gap-1"
          >
            {NAV_TABS.map((tab) => {
              const isActive = tab.match.includes(screen);
              return (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setScreen(tab.target)}
                  className={`flex flex-col items-center rounded-lg py-1 text-center transition-colors ${
                    isActive ? 'text-[#fc8019]' : 'text-[#5e636e] hover:text-[#16181d]'
                  }`}
                >
                  <span className="text-xs font-extrabold leading-tight">{tab.label}</span>
                  <span
                    className={`text-[10px] font-bold ${
                      isActive ? 'text-[#fc8019]' : 'text-slate-400'
                    }`}
                  >
                    {tab.sub}
                  </span>
                  {isActive && <span className="mt-0.5 h-0.5 w-6 rounded-full bg-[#fc8019]" />}
                </button>
              );
            })}
          </nav>
        </main>

        <aside className="order-3">
          <McpLogPanel />
        </aside>
      </div>
    </div>
  );
}
