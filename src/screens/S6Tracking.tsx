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
        <h1 className="text-xl font-extrabold text-[#16181d]">Live Tracking &amp; Pickup</h1>
        <p className="text-xs text-[#5e636e]">
          {tracking?.detail ?? 'Hot batch arrived at Hostel 4 Gate'}
        </p>
      </div>

      {/* Plum Bolt Batch Card */}
      <div
        className="rounded-2xl text-white p-4 space-y-2 text-xs shadow-md"
        style={{
          background: 'linear-gradient(135deg, #4b123f 0%, #7c1d4b 100%)',
        }}
      >
        <div className="flex items-center justify-between">
          <span className="font-extrabold text-[#ffe11b]">
            Batch {placedOrder?.batchId ?? 'BATCH-H4-2000'}
          </span>
          <span className="rounded-full bg-[#1ba672] px-2.5 py-0.5 font-extrabold text-white">
            {tracking?.stage ?? 'IN_LOCKER'}
          </span>
        </div>
        <div className="text-pink-100">
          1 bag · {selectedPool.joinedCount} students · 1 rider · ETA {tracking?.etaMinutes ?? 4} min
        </div>
      </div>

      {curfewNotice && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs font-bold text-amber-950">
          {curfewNotice}
        </div>
      )}

      {handoffMethod === 'GATE_LOCKER' ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-extrabold text-[#16181d]">Heated Gate Locker B-12</span>
            <span className="rounded bg-[#ffe11b] px-2 py-0.5 font-mono text-xs font-black text-[#16181d]">
              OTP: {expectedOtp}
            </span>
          </div>

          <label className="block text-xs font-bold text-[#5e636e]">
            Enter 4-digit OTP to open compartment
            <div className="mt-1.5 flex gap-2">
              <input
                id="locker-otp-input"
                name="lockerOtp"
                type="text"
                maxLength={4}
                value={otpEntered}
                onChange={(e) => setOtpEntered(e.target.value)}
                placeholder="4821"
                className="w-28 rounded-xl border border-slate-300 bg-[#f8f9fb] px-3 py-2 text-base font-mono font-bold text-[#16181d] focus:border-[#fc8019] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOtpEntered(expectedOtp)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#16181d] hover:bg-slate-50"
              >
                Fill {expectedOtp}
              </button>
            </div>
          </label>

          <button
            type="button"
            disabled={!otpMatches || lockerOpened}
            onClick={openLocker}
            className="w-full rounded-xl bg-[#1ba672] py-2.5 text-sm font-extrabold text-white hover:opacity-95 disabled:opacity-50"
          >
            {lockerOpened ? '✓ Locker B-12 Opened!' : 'Open Heated Locker'}
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-extrabold text-[#16181d]">
              Runner: {SEEDED_RUNNER.firstName}
            </span>
            <span className="rounded-full bg-[#1ba672]/15 px-2.5 py-0.5 text-xs font-extrabold text-[#117a53]">
              Earns {formatRupees(SEEDED_RUNNER.earningPaise)}
            </span>
          </div>
          <p className="text-xs text-[#5e636e]">
            Delivering from gate to your room/desk. Share OTP{' '}
            <strong className="font-mono text-[#16181d]">{expectedOtp}</strong> on arrival.
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setScreen('S7')}
        className="w-full rounded-xl bg-[#fc8019] py-3 text-sm font-extrabold text-white shadow-sm hover:bg-[#e66a06]"
      >
        Complete Pickup &amp; View Savings →
      </button>
    </div>
  );
}
