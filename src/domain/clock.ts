/** Seed time: 7:48 PM (19:48) in minutes from midnight. */
export const SEED_TIME_MINUTES = 19 * 60 + 48;

export function advanceMinutes(currentMinutes: number, deltaMinutes: number): number {
  return currentMinutes + deltaMinutes;
}

export function minutesUntil(nowMinutes: number, targetMinutes: number): number {
  return Math.max(0, targetMinutes - nowMinutes);
}

export function formatClockTime(totalMinutes: number): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const hours24 = Math.floor(normalized / 60);
  const mins = normalized % 60;
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${String(mins).padStart(2, '0')} ${period}`;
}
