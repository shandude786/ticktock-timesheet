import { Project, WorkType, SelectOption } from "@/types";

// ============================================
// BUSINESS CONSTANTS
// ============================================

export const HOURS_PER_WEEK = 40;
export const DEFAULT_PER_PAGE = 5;
export const PER_PAGE_OPTIONS: SelectOption[] = [
  { value: "5", label: "5 per page" },
  { value: "10", label: "10 per page" },
  { value: "20", label: "20 per page" },
];

// ============================================
// PROJECT OPTIONS
// ============================================

export const PROJECTS: Project[] = [
  { id: "proj-1", name: "Project Name" },
  { id: "proj-2", name: "Mobile App" },
  { id: "proj-3", name: "Dashboard Redesign" },
  { id: "proj-4", name: "API Development" },
  { id: "proj-5", name: "DevOps Setup" },
];

// ============================================
// WORK TYPE OPTIONS
// ============================================

export const WORK_TYPES: WorkType[] = [
  { id: "development", label: "Development" },
  { id: "bug-fixes", label: "Bug fixes" },
  { id: "testing", label: "Testing" },
  { id: "design", label: "Design" },
  { id: "meeting", label: "Meeting" },
  { id: "documentation", label: "Documentation" },
  { id: "code-review", label: "Code Review" },
];

// ============================================
// STATUS CONFIGURATION
// ============================================

export const STATUS_CONFIG = {
  COMPLETED: {
    label: "COMPLETED",
    bgColor: "bg-status-completed-bg",
    textColor: "text-green-700",
    actionLabel: "View",
  },
  INCOMPLETE: {
    label: "INCOMPLETE",
    bgColor: "bg-status-incomplete-bg",
    textColor: "text-yellow-700",
    actionLabel: "Update",
  },
  MISSING: {
    label: "MISSING",
    bgColor: "bg-status-missing-bg",
    textColor: "text-red-700",
    actionLabel: "Create",
  },
} as const;

// ============================================
// STATUS FILTER OPTIONS
// ============================================

export const STATUS_FILTER_OPTIONS: SelectOption[] = [
  { value: "ALL", label: "All Status" },
  { value: "COMPLETED", label: "Completed" },
  { value: "INCOMPLETE", label: "Incomplete" },
  { value: "MISSING", label: "Missing" },
];

// ============================================
// ROUTES
// ============================================

export const ROUTES = {
  LOGIN: "/login",
  DASHBOARD: "/timesheets",
  TIMESHEET_DETAIL: (weekId: string) => `/timesheets/${weekId}`,
} as const;

// ============================================
// API ENDPOINTS (Internal)
// ============================================

export const API_ENDPOINTS = {
  TIMESHEETS: "/api/timesheets",
  TIMESHEET_DETAIL: (weekId: string) => `/api/timesheets/${weekId}`,
  ENTRIES: "/api/entries",
  ENTRY_DETAIL: (entryId: string) => `/api/entries/${entryId}`,
} as const;