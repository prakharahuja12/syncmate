import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { SEEDED_MENU_ITEMS, SEEDED_POOLS, SEEDED_RESTAURANTS } from '../../fixtures/seed';
import { advanceMinutes, SEED_TIME_MINUTES } from '../domain/clock';
import type { HandoffMethod } from '../domain/handoff';
import { evaluatePoolAtTime } from '../domain/pools';
import { DEFAULT_BATCH_TRIP_COST_PAISE } from '../domain/pricing';
import { useMcp } from '../mcp';
import { clearMcpLogs } from '../mcp/logStore';
import {
  AppContext,
  SCREEN_PROBLEM_MAP,
  type AppContextValue,
  type AppState,
  type PassPlan,
  type ScreenId,
} from './appContext';

function createInitialState(): AppState {
  return {
    screen: 'S1',
    clockMinutes: SEED_TIME_MINUTES,
    clockSpeed: 1,
    reducedMotion: false,
    collegeId: '23CS0418',
    isVerified: false,
    passPlan: 'SKIP_MESS_10',
    skipMessCredits: 10,
    restaurants: SEEDED_RESTAURANTS,
    pools: SEEDED_POOLS.map((p) => ({ ...p })),
    selectedPoolId: SEEDED_POOLS[0].id,
    menuItems: SEEDED_MENU_ITEMS.filter((m) => m.restaurantId === SEEDED_POOLS[0].restaurantId),
    selectedItemId: SEEDED_MENU_ITEMS[0].id,
    hasJoinedPool: false,
    useSkipMessCredit: false,
    placedOrder: null,
    handoffMethod: 'GATE_LOCKER',
    tracking: null,
    otpEntered: '',
    lockerOpened: false,
    tripCostPaise: DEFAULT_BATCH_TRIP_COST_PAISE,
  };
}

export function AppProvider({ children }: { children: ReactNode }) {
  const mcp = useMcp();
  const [state, setState] = useState<AppState>(createInitialState);

  useEffect(() => {
    void mcp.search_restaurants({ campus: 'North Campus' }).then((restaurants) => {
      setState((prev) => ({ ...prev, restaurants }));
    });
  }, [mcp]);

  // Simulated clock tick when speed is x30 (advances 1 simulated minute per 2s)
  useEffect(() => {
    if (state.clockSpeed === 1) return;
    const id = window.setInterval(() => {
      setState((prev) => {
        const nextMinutes = advanceMinutes(prev.clockMinutes, 1);
        return {
          ...prev,
          clockMinutes: nextMinutes,
          pools: prev.pools.map((p) => evaluatePoolAtTime(p, nextMinutes)),
        };
      });
    }, 2000);
    return () => window.clearInterval(id);
  }, [state.clockSpeed]);

  const setScreen = useCallback((screen: ScreenId) => {
    setState((prev) => ({ ...prev, screen }));
  }, []);

  const setCollegeId = useCallback((collegeId: string) => {
    setState((prev) => ({ ...prev, collegeId }));
  }, []);

  const setPassPlan = useCallback((passPlan: PassPlan) => {
    setState((prev) => ({ ...prev, passPlan }));
  }, []);

  const verifyCollegeId = useCallback((passPlan: PassPlan) => {
    setState((prev) => ({
      ...prev,
      isVerified: true,
      passPlan,
      skipMessCredits: passPlan === 'SKIP_MESS_10' ? 10 : 4,
    }));
  }, []);

  const selectPool = useCallback(
    async (poolId: string) => {
      const pool = state.pools.find((p) => p.id === poolId) ?? state.pools[0];
      const items = await mcp.get_menu({ restaurantId: pool.restaurantId });
      setState((prev) => ({
        ...prev,
        selectedPoolId: pool.id,
        menuItems: items,
        selectedItemId: items[0]?.id ?? prev.selectedItemId,
        screen: 'S3',
      }));
    },
    [mcp, state.pools],
  );

  const selectItem = useCallback((selectedItemId: string) => {
    setState((prev) => ({ ...prev, selectedItemId }));
  }, []);

  const joinSelectedPool = useCallback(async () => {
    const result = await mcp.update_cart({
      poolId: state.selectedPoolId,
      itemId: state.selectedItemId,
      quantity: 1,
    });
    setState((prev) => ({
      ...prev,
      hasJoinedPool: true,
      pools: prev.pools.map((p) =>
        p.id === prev.selectedPoolId
          ? {
              ...p,
              joinedCount: Math.max(
                p.joinedCount + (prev.hasJoinedPool ? 0 : 1),
                result.mergedOrderCount,
              ),
            }
          : p,
      ),
      screen: 'S4',
    }));
  }, [mcp, state.selectedItemId, state.selectedPoolId]);

  const setUseSkipMessCredit = useCallback((useSkipMessCredit: boolean) => {
    setState((prev) => ({ ...prev, useSkipMessCredit }));
  }, []);

  const payAndPlaceOrder = useCallback(
    async (totalPaise: number) => {
      const placedOrder = await mcp.place_order({
        poolId: state.selectedPoolId,
        itemId: state.selectedItemId,
        totalPaise,
      });
      setState((prev) => ({
        ...prev,
        placedOrder,
        skipMessCredits: prev.useSkipMessCredit
          ? Math.max(0, prev.skipMessCredits - 1)
          : prev.skipMessCredits,
        screen: 'S5',
      }));
    },
    [mcp, state.selectedItemId, state.selectedPoolId],
  );

  const setHandoffMethod = useCallback((handoffMethod: HandoffMethod) => {
    setState((prev) => ({ ...prev, handoffMethod }));
  }, []);

  const loadTracking = useCallback(async () => {
    const orderId = state.placedOrder?.orderId ?? 'ORD-4821';
    const tracking = await mcp.track_order({ orderId });
    setState((prev) => ({ ...prev, tracking, screen: 'S6' }));
  }, [mcp, state.placedOrder?.orderId]);

  const setOtpEntered = useCallback((otpEntered: string) => {
    setState((prev) => ({ ...prev, otpEntered }));
  }, []);

  const openLocker = useCallback(() => {
    setState((prev) => ({ ...prev, lockerOpened: true }));
  }, []);

  const setClockSpeed = useCallback((clockSpeed: 1 | 30) => {
    setState((prev) => ({ ...prev, clockSpeed }));
  }, []);

  const jumpToCutoff = useCallback(() => {
    setState((prev) => {
      const targetPool = prev.pools.find((p) => p.id === prev.selectedPoolId) ?? prev.pools[0];
      const nextMinutes = Math.max(prev.clockMinutes, targetPool.cutoffMinutes);
      return {
        ...prev,
        clockMinutes: nextMinutes,
        pools: prev.pools.map((p) => evaluatePoolAtTime(p, nextMinutes)),
      };
    });
  }, []);

  const setReducedMotion = useCallback((reducedMotion: boolean) => {
    setState((prev) => ({ ...prev, reducedMotion }));
  }, []);

  const setTripCostPaise = useCallback((tripCostPaise: number) => {
    setState((prev) => ({ ...prev, tripCostPaise }));
  }, []);

  const resetDemo = useCallback(() => {
    clearMcpLogs();
    setState(createInitialState());
    void mcp.search_restaurants({ campus: 'North Campus' });
  }, [mcp]);

  const value = useMemo<AppContextValue>(() => {
    const selectedPool = state.pools.find((p) => p.id === state.selectedPoolId) ?? state.pools[0];
    const selectedItem =
      state.menuItems.find((m) => m.id === state.selectedItemId) ?? SEEDED_MENU_ITEMS[0];
    return {
      ...state,
      activeProblems: SCREEN_PROBLEM_MAP[state.screen],
      selectedPool,
      selectedItem,
      setScreen,
      setCollegeId,
      verifyCollegeId,
      setPassPlan,
      selectPool,
      selectItem,
      joinSelectedPool,
      setUseSkipMessCredit,
      payAndPlaceOrder,
      setHandoffMethod,
      loadTracking,
      setOtpEntered,
      openLocker,
      setClockSpeed,
      jumpToCutoff,
      setReducedMotion,
      setTripCostPaise,
      resetDemo,
    };
  }, [
    state,
    setScreen,
    setCollegeId,
    verifyCollegeId,
    setPassPlan,
    selectPool,
    selectItem,
    joinSelectedPool,
    setUseSkipMessCredit,
    payAndPlaceOrder,
    setHandoffMethod,
    loadTracking,
    setOtpEntered,
    openLocker,
    setClockSpeed,
    jumpToCutoff,
    setReducedMotion,
    setTripCostPaise,
    resetDemo,
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export { useAppStore } from './appContext';
export type { PassPlan, ProblemId, ScreenId } from './appContext';
