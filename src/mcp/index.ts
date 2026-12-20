import { useSyncExternalStore } from 'react';
import { LiveMcpClient } from './liveMcpClient';
import { getMcpLogs, subscribeMcpLogs } from './logStore';
import { MockMcpClient } from './mockMcpClient';
import type { McpClient, McpLogEntry } from './types';

const useLive = import.meta.env.VITE_USE_LIVE_MCP === 'true';
const activeClient: McpClient = useLive ? new LiveMcpClient() : new MockMcpClient();

export function useMcp(): McpClient {
  return activeClient;
}

export function useMcpLogs(): McpLogEntry[] {
  return useSyncExternalStore(subscribeMcpLogs, getMcpLogs, getMcpLogs);
}

export type {
  CartUpdateResult,
  McpClient,
  McpLogEntry,
  McpMode,
  MenuItem,
  OrderTrackingResult,
  PlacedOrderResult,
  RestaurantSummary,
} from './types';
