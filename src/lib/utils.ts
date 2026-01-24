import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, parseISO, startOfWeek, endOfWeek, eachDayOfInterval, isWithinInterval } from "date-fns";
import { TimesheetStatus, TimesheetEntry } from "@/types";
import { HOURS_PER_WEEK } from "@/constants";

// ============================================
// CLASSNAME UTILITY
// ============================================

/**
 * Merges Tailwind CSS classes intelligently
 * Combines clsx for conditional classes and tailwind-merge to avoid conflicts
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ============================================
// DATE UTILITIES
// ============================================

/**
 * Format date to display format
 * @example formatDate("2024-01-21") => "Jan 21"
 */
export function formatDate(dateString: string): string {
  return format(parseISO(dateString), "MMM d");
}

/**
 * Format date range for display
 * @example formatDateRange("2024-01-01", "2024-01-05") => "1 - 5 January, 2024"
 */
export function formatDateRange(startDate: string, endDate: string): string {
  const start = parseISO(startDate);
  const end = parseISO(endDate);

  const startDay = format(start, "d");
  const endDay = format(end, "d");
  const monthYear = format(end, "MMMM, yyyy");

  // Check if same month
  if (format(start, "MMMM yyyy") === format(end, "MMMM yyyy")) {
    return `${startDay} - ${endDay} ${monthYear}`;
  }

  // Different months
  const startMonth = format(start, "MMMM");
  return `${startDay} ${startMonth} - ${endDay} ${monthYear}`;
}

/**
 * Format full date
 * @example formatFullDate("2024-01-21") => "21 January, 2024"
 */
export function formatFullDate(dateString: string): string {
  return format(parseISO(dateString), "d MMMM, yyyy");
}

/**
 * Get all days in a week given start and end date
 */
export function getDaysInWeek(startDate: string, endDate: string): string[] {
  const start = parseISO(startDate);
  const end = parseISO(endDate);

  const days = eachDayOfInterval({ start, end });
  return days.map((day) => format(day, "yyyy-MM-dd"));
}

/**
 * Check if a date range overlaps with given filter range
 */
export function isDateInRange(
  startDate: string,
  endDate: string,
  filterFrom?: string,
  filterTo?: string
): boolean {
  if (!filterFrom && !filterTo) return true;

  const start = parseISO(startDate);
  const end = parseISO(endDate);

  if (filterFrom && filterTo) {
    const from = parseISO(filterFrom);
    const to = parseISO(filterTo);
    // Check if ranges overlap
    return start <= to && end >= from;
  }

  if (filterFrom) {
    const from = parseISO(filterFrom);
    return end >= from;
  }

  if (filterTo) {
    const to = parseISO(filterTo);
    return start <= to;
  }

  return true;
}

// ============================================
// STATUS UTILITIES
// ============================================

/**
 * Calculate status based on total hours
 */
export function calculateStatus(totalHours: number): TimesheetStatus {
  if (totalHours >= HOURS_PER_WEEK) return "COMPLETED";
  if (totalHours > 0) return "INCOMPLETE";
  return "MISSING";
}

/**
 * Calculate total hours from entries
 */
export function calculateTotalHours(entries: TimesheetEntry[]): number {
  return entries.reduce((sum, entry) => sum + entry.hours, 0);
}

// ============================================
// ID GENERATION
// ============================================

/**
 * Generate unique ID
 */
export function generateId(prefix: string = "id"): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// ============================================
// VALIDATION UTILITIES
// ============================================

/**
 * Check if email is valid
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ============================================
// ARRAY UTILITIES
// ============================================

/**
 * Group array items by a key
 */
export function groupBy<T>(array: T[], keyFn: (item: T) => string): Record<string, T[]> {
  return array.reduce((result, item) => {
    const key = keyFn(item);
    if (!result[key]) {
      result[key] = [];
    }
    result[key].push(item);
    return result;
  }, {} as Record<string, T[]>);
}

// ============================================
// NUMBER UTILITIES
// ============================================

/**
 * Clamp number between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Calculate percentage
 */
export function calculatePercentage(current: number, total: number): number {
  if (total === 0) return 0;
  return Math.min(Math.round((current / total) * 100), 100);
}