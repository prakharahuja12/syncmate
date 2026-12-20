import { createContext, useContext } from 'react';
import type { HandoffMethod } from '../domain/handoff';
import type { HostelPool } from '../domain/pools';
import type {
  MenuItem,
  OrderTrackingResult,
  PlacedOrderResult,
  RestaurantSummary,
} from '../mcp';

export type ScreenId = 'S1' | 'S2' | 'S3' | 'S4' | 'S5' | 'S6' | 'S7' | 'S8';
export type ProblemId = 'P1' | 'P2' | 'P3';
export type PassPlan = 'CAMPUS_PASS' | 'SKIP_MESS_10';

export const SCREEN_PROBLEM_MAP: Record<ScreenId, ProblemId[]> = {
  S1: ['P3'],
  S2: ['P1'],
  S3: ['P1'],
  S4: ['P3', 'P1'],
  S5: ['P2'],
  S6: ['P2'],
  S7: ['P1', 'P2', 'P3'],
  S8: ['P1'],
};

export interface AppState {
  screen: ScreenId;
  clockMinutes: number;
  clockSpeed: 1 | 30;
  reducedMotion: boolean;
  collegeId: string;
  isVerified: boolean;
  passPlan: PassPlan;
  skipMessCredits: number;
  restaurants: RestaurantSummary[];
  pools: HostelPool[];
  selectedPoolId: string;
  menuItems: MenuItem[];
  selectedItemId: string;
  hasJoinedPool: boolean;
  useSkipMessCredit: boolean;
  placedOrder: PlacedOrderResult | null;
  handoffMethod: HandoffMethod;
  tracking: OrderTrackingResult | null;
  otpEntered: string;
  lockerOpened: boolean;
  tripCostPaise: number;
}

export interface AppContextValue extends AppState {
  activeProblems: ProblemId[];
  selectedPool: HostelPool;
  selectedItem: MenuItem;
  setScreen: (screen: ScreenId) => void;
  setCollegeId: (id: string) => void;
  verifyCollegeId: (plan: PassPlan) => void;
  setPassPlan: (plan: PassPlan) => void;
  selectPool: (poolId: string) => Promise<void>;
  selectItem: (itemId: string) => void;
  joinSelectedPool: () => Promise<void>;
  setUseSkipMessCredit: (use: boolean) => void;
  payAndPlaceOrder: (totalPaise: number) => Promise<void>;
  setHandoffMethod: (method: HandoffMethod) => void;
  loadTracking: () => Promise<void>;
  setOtpEntered: (otp: string) => void;
  openLocker: () => void;
  setClockSpeed: (speed: 1 | 30) => void;
  jumpToCutoff: () => void;
  setReducedMotion: (reduced: boolean) => void;
  setTripCostPaise: (paise: number) => void;
  resetDemo: () => void;
}

export const AppContext = createContext<AppContextValue | null>(null);

export function useAppStore(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppStore must be used inside AppProvider');
  }
  return ctx;
}
