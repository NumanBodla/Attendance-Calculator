export type AttendanceStatus = 'safe' | 'warn' | 'danger' | 'invalid';

export interface AttendanceResult {
  valid: boolean;
  error?: string;
  percentage: number;
  status: AttendanceStatus;
  neededClasses: number;
  safeBunks: number;
  maxPossiblePct: number;
  unreachable100: boolean;
  summaryText: string;
}

/**
 * Pure, dependency-free (<1ms) attendance calculation engine.
 * Handles edge cases: total=0, attended>total, negative values, and target=100% unreachable.
 */
export function calculateAttendance(
  attendedRaw: number,
  totalRaw: number,
  targetPctRaw: number
): AttendanceResult {
  const attended = Number.isFinite(attendedRaw) ? attendedRaw : 0;
  const total = Number.isFinite(totalRaw) ? totalRaw : 0;
  const targetPct = Math.min(100, Math.max(1, Number.isFinite(targetPctRaw) ? targetPctRaw : 75));

  if (attended < 0 || total < 0) {
    return {
      valid: false,
      error: 'Values cannot be negative. Enter 0 or higher.',
      percentage: 0,
      status: 'invalid',
      neededClasses: 0,
      safeBunks: 0,
      maxPossiblePct: 0,
      unreachable100: false,
      summaryText: 'Enter valid non-negative numbers.',
    };
  }

  if (total === 0) {
    return {
      valid: false,
      error: 'Enter total classes conducted (must be greater than 0) to compute percentage.',
      percentage: 0,
      status: 'invalid',
      neededClasses: 0,
      safeBunks: 0,
      maxPossiblePct: 100,
      unreachable100: false,
      summaryText: 'Waiting for total classes > 0.',
    };
  }

  if (attended > total) {
    return {
      valid: false,
      error: 'Classes attended cannot exceed total classes conducted.',
      percentage: 0,
      status: 'invalid',
      neededClasses: 0,
      safeBunks: 0,
      maxPossiblePct: 0,
      unreachable100: false,
      summaryText: 'Attended classes must be less than or equal to total classes.',
    };
  }

  const percentage = (attended / total) * 100;
  const targetRatio = targetPct / 100;
  const missed = total - attended;

  // Edge case: Target = 100% when at least 1 class was already missed
  if (targetPct === 100 && missed > 0) {
    const maxWith100Future = ((attended + 100) / (total + 100)) * 100;
    return {
      valid: true,
      percentage,
      status: 'danger',
      neededClasses: 0,
      safeBunks: 0,
      maxPossiblePct: maxWith100Future,
      unreachable100: true,
      summaryText: `100% is mathematically unreachable after missing ${missed} class(es). Even attending the next 100 classes yields ${maxWith100Future.toFixed(1)}%.`,
    };
  }

  let neededClasses = 0;
  let safeBunks = 0;

  if (percentage < targetPct) {
    // ceil((targetRatio * total - attended) / (1 - targetRatio))
    const rawNeeded = (targetRatio * total - attended) / (1 - targetRatio);
    neededClasses = Math.max(1, Math.ceil(rawNeeded - 1e-9));
  } else {
    // floor((attended / targetRatio) - total)
    const rawSafe = attended / targetRatio - total;
    safeBunks = Math.max(0, Math.floor(rawSafe + 1e-9));
  }

  let status: AttendanceStatus = 'safe';
  if (percentage < targetPct) {
    status = targetPct - percentage <= 5 ? 'warn' : 'danger';
  }

  const summaryText =
    percentage < targetPct
      ? `Attend ${neededClasses} consecutive class${neededClasses === 1 ? '' : 'es'} to reach ${targetPct}%.`
      : safeBunks > 0
      ? `Safe! You can bunk ${safeBunks} class${safeBunks === 1 ? '' : 'es'} and stay at or above ${targetPct}%.`
      : `On target (${percentage.toFixed(1)}%), but 0 safe bunks remaining — attend the next class.`;

  return {
    valid: true,
    percentage,
    status,
    neededClasses,
    safeBunks,
    maxPossiblePct: 100,
    unreachable100: false,
    summaryText,
  };
}

export function formatPct(val: number): string {
  if (!Number.isFinite(val)) return '0.0%';
  return `${val.toFixed(1)}%`;
}
