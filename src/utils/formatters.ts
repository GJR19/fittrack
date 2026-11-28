export function formatTimer(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatDurationShort(totalSeconds: number): string {
  const mins = Math.round(totalSeconds / 60);
  return `${mins}m`;
}

export function formatDurationMinutes(totalSeconds: number): number {
  return Math.round(totalSeconds / 60);
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '';
  const today = getTodayIsoDate();
  if (isoDate === today) return 'TODAY';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dateObj = new Date(y, (m || 1) - 1, d || 1);
  return dateObj.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function formatEyebrowDate(date: Date = new Date()): string {
  return date
    .toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })
    .toUpperCase();
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getRelativeIsoDate(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function estimateCalories(
  durationSeconds: number,
  completedSetsCount: number,
  weightKg: number = 76
): number {
  // Realistic MET-based estimate (~6.0 MET for resistance + cardio blend), minimum 3 kcal for short demo logs
  const minutes = Math.max(durationSeconds / 60, completedSetsCount * 0.45);
  const kcal = Math.round((6.0 * 3.5 * weightKg * minutes) / 200);
  return Math.max(kcal, completedSetsCount > 0 ? 3 : 0);
}

export function parseDefaultReps(repsOrTime: string): number {
  const match = repsOrTime.match(/\d+/);
  return match ? parseInt(match[0], 10) : 10;
}
