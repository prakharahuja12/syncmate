import { SEEDED_MENU_ITEMS, SEEDED_RESTAURANTS } from '../../fixtures/seed';
import { SEEDED_OTP } from '../domain/handoff';
import { formatRupees } from '../domain/money';
import { appendMcpLog } from './logStore';
import type {
  CartUpdateResult,
  McpClient,
  MenuItem,
  OrderTrackingResult,
  PlacedOrderResult,
  RestaurantSummary,
} from './types';

export class MockMcpClient implements McpClient {
  readonly mode = 'MOCK' as const;

  async search_restaurants(query: { campus: string }): Promise<RestaurantSummary[]> {
    const start = performance.now();
    const results = SEEDED_RESTAURANTS;
    this.log(
      'search_restaurants',
      `campus="${query.campus}"`,
      `${results.length} campus restaurants`,
      start,
    );
    return results;
  }

  async get_menu(query: { restaurantId: string }): Promise<MenuItem[]> {
    const start = performance.now();
    const items = SEEDED_MENU_ITEMS.filter((item) => item.restaurantId === query.restaurantId);
    this.log('get_menu', `restaurant="${query.restaurantId}"`, `${items.length} curated meals`, start);
    return items;
  }

  async update_cart(input: {
    poolId: string;
    itemId: string;
    quantity: number;
  }): Promise<CartUpdateResult> {
    const start = performance.now();
    const result: CartUpdateResult = {
      poolId: input.poolId,
      mergedOrderCount: 10,
      status: 'MERGED',
    };
    this.log(
      'update_cart',
      `pool="${input.poolId}", item="${input.itemId}", qty=${input.quantity}`,
      `merged=${result.mergedOrderCount} orders`,
      start,
    );
    return result;
  }

  async place_order(input: {
    poolId: string;
    itemId: string;
    totalPaise: number;
  }): Promise<PlacedOrderResult> {
    const start = performance.now();
    const result: PlacedOrderResult = {
      orderId: 'ORD-4821',
      batchId: 'BATCH-H4-2000',
      otp: SEEDED_OTP,
      status: 'CONFIRMED',
    };
    this.log(
      'place_order',
      `pool="${input.poolId}", share=${formatRupees(input.totalPaise)}`,
      `order=${result.orderId}, otp=${result.otp}`,
      start,
    );
    return result;
  }

  async track_order(query: { orderId: string }): Promise<OrderTrackingResult> {
    const start = performance.now();
    const result: OrderTrackingResult = {
      orderId: query.orderId,
      stage: 'IN_LOCKER',
      etaMinutes: 4,
      detail: 'Hot batch arrived at Hostel 4 Gate Locker B-12',
    };
    this.log('track_order', `order="${query.orderId}"`, `stage=${result.stage}`, start);
    return result;
  }

  private log(capability: string, requestSummary: string, responseSummary: string, start: number): void {
    const latencyMs = Math.max(1, Math.round(performance.now() - start));
    appendMcpLog({
      capability,
      requestSummary,
      responseSummary,
      latencyMs,
      mode: this.mode,
    });
  }
}
