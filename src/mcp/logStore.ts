import type { McpLogEntry } from './types';

type Listener = () => void;

let entries: McpLogEntry[] = [];
const listeners = new Set<Listener>();

export function appendMcpLog(entry: Omit<McpLogEntry, 'id' | 'timestamp'>): McpLogEntry {
  const fullEntry: McpLogEntry = {
    ...entry,
    id: `mcp-${entries.length + 1}`,
    timestamp: new Date().toISOString(),
  };
  entries = [fullEntry, ...entries];
  listeners.forEach((listener) => listener());
  return fullEntry;
}

export function getMcpLogs(): McpLogEntry[] {
  return entries;
}

export function clearMcpLogs(): void {
  entries = [];
  listeners.forEach((listener) => listener());
}

export function subscribeMcpLogs(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
