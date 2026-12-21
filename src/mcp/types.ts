export type McpMode = 'MOCK' | 'LIVE';

export interface McpLogEntry {
  id: string;
  timestamp: string;
  capability: string;
  requestSummary: string;
  responseSummary: string;
  latencyMs: number;
  mode: McpMode;
}

export interface RestaurantSummary {
  id: string;
  name: string;
  cuisine: string;
  etaMinutes: number;
  distanceKm: number;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  category: 'Thali' | 'Burger' | 'Biryani' | 'Bowls' | 'Paratha';
  pricePaise: number;
  originalPricePaise: number;
  rating: string;
  ratingCount: number;
  isVeg: boolean;
  isBestseller?: boolean;
  emoji: string;
  tag: string;
}

export interface CartUpdateResult {
  poolId: string;
  mergedOrderCount: number;
  status: 'MERGED';
}

export interface PlacedOrderResult {
  orderId: string;
  batchId: string;
  otp: string;
  status: 'CONFIRMED';
}

export interface OrderTrackingResult {
  orderId: string;
  stage: 'PREPARING' | 'AT_GATE' | 'IN_LOCKER' | 'DELIVERED';
  etaMinutes: number;
  detail: string;
}

export interface McpClient {
  readonly mode: McpMode;
  // TODO(verify): confirm exact Swiggy MCP tool names & params
  search_restaurants(query: { campus: string }): Promise<RestaurantSummary[]>;
  get_menu(query: { restaurantId: string }): Promise<MenuItem[]>;
  update_cart(input: { poolId: string; itemId: string; quantity: number }): Promise<CartUpdateResult>;
  /** Mock-only in prototype: never call live. */
  place_order(input: { poolId: string; itemId: string; totalPaise: number }): Promise<PlacedOrderResult>;
  track_order(query: { orderId: string }): Promise<OrderTrackingResult>;
}
