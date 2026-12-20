import { getCurfewNotice, SEEDED_OTP, SEEDED_RUNNER } from '../domain/handoff';
import { formatRupees } from '../domain/money';
import { useAppStore } from '../state/appStore';

export function S6Tracking() {
  const {
    handoffMethod,
    tracking,
    placedOrder,
    otpEntered,
    setOtpEntered,
    lockerOpened,
    openLocker,
    clockMinutes,
    selectedPool,
    setScreen,
  } = useAppStore();

  const expectedOtp = placedOrder?.otp ?? SEEDED_OTP;
  const curfewNotice = getCurfewNotice(clockMinutes);
  const otpMatches = otpEntered.trim() === expectedOtp;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Live Tracking &amp; Pickup</h1>
        <p className="text-sm text-slate-600">
          {tracking?.detail ?? 'Hot batch arrived at Hostel 4 Gate'}
        </p>
      </div>

      <div className="rounded-xl bg-slate-900 text-white p-3.5 space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="font-bold text-orange-400">
            Batch {placedOrder?.batchId ?? 'BATCH-H4-2000'}
          </span>
          <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-bold text-emerald-300">
            {tracking?.stage ?? 'IN_LOCKER'}
          </span>
        </div>
        <div className="text-slate-300">
          1 bag · {selectedPool.joinedCount} students · 1 rider · ETA {tracking?.etaMinutes ?? 4} min
        </div>
      </div>

      {curfewNotice && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs font-semibold text-amber-950">
          {curfewNotice}
        </div>
      )}

      {handoffMethod === 'GATE_LOCKER' ? (
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-slate-900">Heated Gate Locker B-12</span>
            <span className="font-mono text-xs font-bold text-orange-700">OTP: {expectedOtp}</span>
          </div>

          <label className="block text-xs font-semibold text-slate-700">
            Enter 4-digit OTP to open compartment
            <div className="mt-1 flex gap-2">
              <input
                type="text"
                maxLength={4}
                value={otpEntered}
                onChange={(e) => setOtpEntered(e.target.value)}
                placeholder="4821"
                className="w-28 rounded-lg border border-slate-300 px-3 py-2 text-base font-mono font-bold text-slate-900"
              />
              <button
                type="button"
                onClick={() => setOtpEntered(expectedOtp)}
                className="rounded-lg border border-slate-300 px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Fill {expectedOtp}
              </button>
            </div>
          </label>

          <button
            type="button"
            disabled={!otpMatches || lockerOpened}
            onClick={openLocker}
            className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-bold text-white hover:bg-emerald-500 disabled:opacity-50"
          >
            {lockerOpened ? '✓ Locker B-12 Opened!' : 'Open Heated Locker'}
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-slate-900">
              Runner: {SEEDED_RUNNER.firstName}
            </span>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
              Earns {formatRupees(SEEDED_RUNNER.earningPaise)}
            </span>
          </div>
          <p className="text-xs text-slate-600">
            Delivering from gate to your room/desk. Share OTP{' '}
            <strong className="font-mono text-slate-900">{expectedOtp}</strong> on arrival.
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setScreen('S7')}
        className="w-full rounded-xl bg-slate-900 py-3 text-sm font-bold text-white hover:bg-slate-800"
      >
        Complete Pickup &amp; View Savings →
      </button>
    </div>
  );
}
