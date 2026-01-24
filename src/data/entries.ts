import { TimesheetEntry } from "@/types";
import { mockTimesheets } from "./timesheets";
import { PROJECTS, WORK_TYPES } from "@/constants";

/**
 * Generate mock entries for all timesheets
 */
function generateMockEntries(): TimesheetEntry[] {
  const entries: TimesheetEntry[] = [];
  let entryId = 1;

  mockTimesheets.forEach((week) => {
    if (week.totalHours === 0) return; // Skip missing weeks

    // Generate entries for each day of the week
    const startDate = new Date(week.startDate);
    let remainingHours = week.totalHours;

    for (let day = 0; day < 5 && remainingHours > 0; day++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + day);
      const dateStr = currentDate.toISOString().split("T")[0];

      // Generate 1-3 entries per day
      const entriesPerDay = Math.min(
        Math.floor(Math.random() * 3) + 1,
        Math.ceil(remainingHours / 4)
      );

      for (let e = 0; e < entriesPerDay && remainingHours > 0; e++) {
        const hours = Math.min(
          Math.floor(Math.random() * 4) + 2, // 2-5 hours
          remainingHours
        );

        const project = PROJECTS[Math.floor(Math.random() * PROJECTS.length)];
        const workType = WORK_TYPES[Math.floor(Math.random() * WORK_TYPES.length)];

        entries.push({
          id: `entry-${entryId++}`,
          weekId: week.id,
          date: dateStr,
          projectId: project.id,
          projectName: project.name,
          workType: workType.id,
          taskDescription: getRandomTaskDescription(workType.id),
          hours,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });

        remainingHours -= hours;
      }
    }
  });

  return entries;
}

/**
 * Get random task description based on work type
 */
function getRandomTaskDescription(workType: string): string {
  const descriptions: Record<string, string[]> = {
    development: [
      "Homepage Development",
      "API Integration",
      "Feature Implementation",
      "Component Development",
      "Database Schema Design",
    ],
    "bug-fixes": [
      "Fix login issue",
      "Resolve UI glitch",
      "Debug payment flow",
      "Fix responsive layout",
      "Resolve memory leak",
    ],
    testing: [
      "Unit Testing",
      "Integration Testing",
      "E2E Testing",
      "Performance Testing",
      "Security Testing",
    ],
    design: [
      "UI Mockups",
      "Wireframing",
      "Design Review",
      "Icon Design",
      "Style Guide Update",
    ],
    meeting: [
      "Sprint Planning",
      "Daily Standup",
      "Client Meeting",
      "Team Retrospective",
      "Design Review Meeting",
    ],
    documentation: [
      "API Documentation",
      "README Update",
      "Technical Spec",
      "User Guide",
      "Code Comments",
    ],
    "code-review": [
      "PR Review",
      "Code Audit",
      "Architecture Review",
      "Security Review",
      "Performance Review",
    ],
  };

  const options = descriptions[workType] || descriptions.development;
  return options[Math.floor(Math.random() * options.length)];
}

// Export the generated mock data
export const mockEntries: TimesheetEntry[] = generateMockEntries();

/**
 * Get entries by week ID
 */
export function getEntriesByWeekId(weekId: string): TimesheetEntry[] {
  return mockEntries.filter((e) => e.weekId === weekId);
}

/**
 * Get entries by date
 */
export function getEntriesByDate(date: string): TimesheetEntry[] {
  return mockEntries.filter((e) => e.date === date);
}

/**
 * Get entry by ID
 */
export function getEntryById(id: string): TimesheetEntry | undefined {
  return mockEntries.find((e) => e.id === id);
}

/**
 * Add new entry (mutable for demo purposes)
 */
export function addEntry(entry: TimesheetEntry): void {
  mockEntries.push(entry);
}

/**
 * Update entry
 */
export function updateEntry(id: string, updates: Partial<TimesheetEntry>): TimesheetEntry | null {
  const index = mockEntries.findIndex((e) => e.id === id);
  if (index === -1) return null;

  mockEntries[index] = { ...mockEntries[index], ...updates, updatedAt: new Date().toISOString() };
  return mockEntries[index];
}

/**
 * Delete entry
 */
export function deleteEntry(id: string): boolean {
  const index = mockEntries.findIndex((e) => e.id === id);
  if (index === -1) return false;

  mockEntries.splice(index, 1);
  return true;
}