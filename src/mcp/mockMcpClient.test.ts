import { beforeEach, describe, expect, it } from 'vitest';
import { clearMcpLogs, getMcpLogs } from './logStore';
import { MockMcpClient } from './mockMcpClient';

describe('MockMcpClient', () => {
  beforeEach(() => {
    clearMcpLogs();
  });

  it('logs every MCP capability call with MOCK mode and latency', async () => {
    const client = new MockMcpClient();

    await client.search_restaurants({ campus: 'North Campus' });
    await client.get_menu({ restaurantId: 'rest-campus-bowl' });
    await client.update_cart({ poolId: 'pool-dinner-8pm', itemId: 'meal-paneer-bowl', quantity: 1 });
    await client.place_order({ poolId: 'pool-dinner-8pm', itemId: 'meal-paneer-bowl', totalPaise: 8415 });
    await client.track_order({ orderId: 'ORD-4821' });

    const logs = getMcpLogs();
    expect(logs).toHaveLength(5);
    expect(logs.map((l) => l.capability).reverse()).toEqual([
      'search_restaurants',
      'get_menu',
      'update_cart',
      'place_order',
      'track_order',
    ]);
    for (const row of logs) {
      expect(row.mode).toBe('MOCK');
      expect(row.latencyMs).toBeGreaterThanOrEqual(1);
    }
  });
});
