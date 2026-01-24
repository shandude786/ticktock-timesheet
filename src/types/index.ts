// ============================================
// USER & AUTHENTICATION TYPES
// ============================================

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  avatar?: string;
}

// Extend NextAuth types
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
  }
}

// ============================================
// TIMESHEET TYPES
// ============================================

export type TimesheetStatus = "COMPLETED" | "INCOMPLETE" | "MISSING";

// Weekly timesheet (Table View - each row)
export interface WeeklyTimesheet {
  id: string;
  weekNumber: number;
  startDate: string; // ISO date string "2024-01-01"
  endDate: string; // ISO date string "2024-01-05"
  totalHours: number;
  status: TimesheetStatus;
}

// Individual task entry (List View - each task)
export interface TimesheetEntry {
  id: string;
  weekId: string;
  date: string; // ISO date string
  projectId: string;
  projectName: string;
  workType: string;
  taskDescription: string;
  hours: number;
  createdAt: string;
  updatedAt: string;
}

// Week details with entries (API response for single week)
export interface WeekDetails {
  week: WeeklyTimesheet;
  entries: TimesheetEntry[];
  entriesByDate: Record<string, TimesheetEntry[]>;
}

// ============================================
// DROPDOWN OPTIONS
// ============================================

export interface Project {
  id: string;
  name: string;
}

export interface WorkType {
  id: string;
  label: string;
}

// ============================================
// API TYPES
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  perPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: PaginationMeta;
}

// ============================================
// FILTER & SORT TYPES
// ============================================

export interface TimesheetFilters {
  dateFrom?: string;
  dateTo?: string;
  status?: TimesheetStatus | "ALL";
}

export type SortColumn = "weekNumber" | "startDate" | "status";
export type SortDirection = "asc" | "desc";

export interface SortConfig {
  column: SortColumn;
  direction: SortDirection;
}

// ============================================
// FORM TYPES
// ============================================

export interface LoginFormData {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface EntryFormData {
  projectId: string;
  workType: string;
  taskDescription: string;
  hours: number;
}

// ============================================
// MODAL TYPES
// ============================================

export type ModalMode = "add" | "edit";

export interface ModalState {
  isOpen: boolean;
  mode: ModalMode;
  selectedEntry?: TimesheetEntry;
  selectedDate?: string;
}

// ============================================
// COMPONENT PROP TYPES
// ============================================

export interface SelectOption {
  value: string;
  label: string;
}

export type BadgeVariant = "success" | "warning" | "error";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";