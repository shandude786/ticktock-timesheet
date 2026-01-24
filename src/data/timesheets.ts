import { WeeklyTimesheet, TimesheetStatus } from "@/types";
import { HOURS_PER_WEEK } from "@/constants";

/**
 * Calculate status based on total hours
 */
function calculateStatus(totalHours: number): TimesheetStatus {
  if (totalHours >= HOURS_PER_WEEK) return "COMPLETED";
  if (totalHours > 0) return "INCOMPLETE";
  return "MISSING";
}

/**
 * Generate mock timesheets for the year
 */
function generateMockTimesheets(): WeeklyTimesheet[] {
  const timesheets: WeeklyTimesheet[] = [];
  const year = 2024;

  // Generate 52 weeks of data
  for (let week = 1; week <= 52; week++) {
    // Calculate start date (Monday) for each week
    const startDate = getWeekStartDate(year, week);
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 4); // Friday (5 working days)

    // Random hours for variety
    let totalHours: number;
    const random = Math.random();
    if (random < 0.6) {
      totalHours = 40; // 60% completed
    } else if (random < 0.85) {
      totalHours = Math.floor(Math.random() * 32) + 8; // 25% incomplete (8-39 hours)
    } else {
      totalHours = 0; // 15% missing
    }

    timesheets.push({
      id: `week-${week}`,
      weekNumber: week,
      startDate: formatDate(startDate),
      endDate: formatDate(endDate),
      totalHours,
      status: calculateStatus(totalHours),
    });
  }

  return timesheets;
}

/**
 * Get the Monday of a given ISO week
 */
function getWeekStartDate(year: number, week: number): Date {
  const jan1 = new Date(year, 0, 1);
  const days = (week - 1) * 7;
  const dayOfWeek = jan1.getDay();
  const diff = dayOfWeek <= 4 ? dayOfWeek - 1 : dayOfWeek - 8;
  const monday = new Date(jan1);
  monday.setDate(jan1.getDate() - diff + days);
  return monday;
}

/**
 * Format date to YYYY-MM-DD
 */
function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

// Export the generated mock data
export const mockTimesheets: WeeklyTimesheet[] = generateMockTimesheets();

/**
 * Get timesheet by ID
 */
export function getTimesheetById(id: string): WeeklyTimesheet | undefined {
  return mockTimesheets.find((t) => t.id === id);
}

/**
 * Get timesheet by week number
 */
export function getTimesheetByWeek(weekNumber: number): WeeklyTimesheet | undefined {
  return mockTimesheets.find((t) => t.weekNumber === weekNumber);
}