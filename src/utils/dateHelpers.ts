/**
 * Date utility helpers for the wall calendar component.
 */

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Indian public holidays (sample set – extend as needed)
export interface Holiday {
  date: string;      // YYYY-MM-DD
  name: string;
}

export const HOLIDAYS: Holiday[] = [
  { date: '2026-01-01', name: 'New Year' },
  { date: '2026-01-26', name: 'Republic Day' },
  { date: '2026-03-17', name: 'Holi' },
  { date: '2026-04-02', name: 'Good Friday' },
  { date: '2026-04-14', name: 'Ambedkar Jayanti' },
  { date: '2026-05-01', name: 'May Day' },
  { date: '2026-08-15', name: 'Independence Day' },
  { date: '2026-10-02', name: 'Gandhi Jayanti' },
  { date: '2026-10-20', name: 'Dussehra' },
  { date: '2026-11-08', name: 'Diwali' },
  { date: '2026-12-25', name: 'Christmas' },
];

/**
 * Get number of days in a month.
 */
export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

/**
 * Get the day-of-week index (0 = Sun) for the first day of the given month.
 */
export function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

/**
 * Format a Date as YYYY-MM-DD.
 */
export function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Build a YYYY-MM-DD string from parts.
 */
export function buildDateStr(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/**
 * Determine whether a date string falls on a known holiday.
 */
export function getHoliday(dateStr: string): Holiday | undefined {
  return HOLIDAYS.find((h) => h.date === dateStr);
}

/**
 * Check if a date string falls between two other date strings (inclusive).
 */
export function isDateInRange(
  dateStr: string,
  start: string | null,
  end: string | null,
): boolean {
  if (!start || !end) return false;
  return dateStr >= start && dateStr <= end;
}

/**
 * Build the localStorage key for a note attached to a range.
 */
export function noteKey(start: string, end: string): string {
  return `${start}_to_${end}`;
}
