import { useMcp, useMcpLogs } from '../mcp';

export function McpLogPanel() {
  const mcp = useMcp();
  const logs = useMcpLogs();

  return (
    <section
      aria-label="Live MCP Log"
      className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 flex flex-col gap-3 max-h-[680px]"
    >
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200">
            Swiggy MCP Log
          </h2>
          <p className="text-xs text-slate-400">Shape matches Swiggy MCP · {logs.length} calls</p>
        </div>
        <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
          {mcp.mode}
        </span>
      </div>

      <div className="overflow-y-auto space-y-2 pr-1">
        {logs.map((entry) => (
          <div
            key={entry.id}
            className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 text-xs space-y-1"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono font-semibold text-orange-300">{entry.capability}</span>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400">{entry.latencyMs} ms</span>
                <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-semibold text-emerald-300">
                  {entry.mode}
                </span>
              </div>
            </div>
            <div className="text-slate-400 truncate" title={entry.requestSummary}>
              req: {entry.requestSummary}
            </div>
            <div className="text-slate-200 truncate" title={entry.responseSummary}>
              res: {entry.responseSummary}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
