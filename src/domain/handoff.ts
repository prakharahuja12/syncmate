export type HandoffMethod = 'GATE_LOCKER' | 'STUDENT_RUNNER';

export interface HandoffOption {
  method: HandoffMethod;
  label: string;
  etaMinutes: number;
  detail: string;
}

export const HOSTEL_LOCKOUT_MINUTES = 22 * 60 + 30; // 10:30 PM
export const SEEDED_OTP = '4821';
export const SEEDED_RUNNER = {
  firstName: 'Aarav',
  earningPaise: 1800, // ₹18 (within ₹15–₹20)
};

export function getHandoffOptions(): HandoffOption[] {
  return [
    {
      method: 'GATE_LOCKER',
      label: 'Heated Gate Locker',
      etaMinutes: 4,
      detail: 'Compartment B-12 · 4-digit OTP pickup',
    },
    {
      method: 'STUDENT_RUNNER',
      label: 'Student Runner',
      etaMinutes: 7,
      detail: `Deliver to Room/Desk · ${SEEDED_RUNNER.firstName} (earns ₹18)`,
    },
  ];
}

export function isCurfewActive(nowMinutes: number): boolean {
  return nowMinutes >= HOSTEL_LOCKOUT_MINUTES;
}

export function getCurfewNotice(nowMinutes: number): string | null {
  if (!isCurfewActive(nowMinutes)) {
    return null;
  }
  return 'Hostel lockout at 10:30 PM: use the lobby locker';
}
