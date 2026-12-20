import type {
  CartUpdateResult,
  McpClient,
  MenuItem,
  OrderTrackingResult,
  PlacedOrderResult,
  RestaurantSummary,
} from './types';

export class LiveMcpClient implements McpClient {
  readonly mode = 'LIVE' as const;

  async search_restaurants(_query: { campus: string }): Promise<RestaurantSummary[]> {
    throw new Error('LiveMcpClient is a stub. Set VITE_USE_LIVE_MCP=false for prototype mode.');
  }

  async get_menu(_query: { restaurantId: string }): Promise<MenuItem[]> {
    throw new Error('LiveMcpClient is a stub. Set VITE_USE_LIVE_MCP=false for prototype mode.');
  }

  async update_cart(_input: {
    poolId: string;
    itemId: string;
    quantity: number;
  }): Promise<CartUpdateResult> {
    throw new Error('LiveMcpClient is a stub. Set VITE_USE_LIVE_MCP=false for prototype mode.');
  }

  async place_order(_input: {
    poolId: string;
    itemId: string;
    totalPaise: number;
  }): Promise<PlacedOrderResult> {
    throw new Error('place_order must never be called live in the prototype.');
  }

  async track_order(_query: { orderId: string }): Promise<OrderTrackingResult> {
    throw new Error('LiveMcpClient is a stub. Set VITE_USE_LIVE_MCP=false for prototype mode.');
  }
}
