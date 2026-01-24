import { ApiResponse, PaginatedResponse } from "@/types";

// ============================================
// BASE FETCH WRAPPER
// ============================================

interface FetchOptions extends RequestInit {
  params?: Record<string, string | number | undefined>;
}

/**
 * Base fetch wrapper with error handling
 */
async function baseFetch<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const { params, ...fetchOptions } = options;

  // Build URL with query params
  let url = endpoint;
  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        searchParams.append(key, String(value));
      }
    });
    const queryString = searchParams.toString();
    if (queryString) {
      url += `?${queryString}`;
    }
  }

  // Default headers
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...fetchOptions.headers,
  };

  const response = await fetch(url, {
    ...fetchOptions,
    headers,
  });

  // Parse response
  const data = await response.json();

  // Handle HTTP errors
  if (!response.ok) {
    throw new Error(data.error || data.message || "Something went wrong");
  }

  return data;
}

// ============================================
// API METHODS
// ============================================

export const api = {
  /**
   * GET request
   */
  get: <T>(endpoint: string, params?: Record<string, string | number | undefined>) =>
    baseFetch<T>(endpoint, { method: "GET", params }),

  /**
   * POST request
   */
  post: <T>(endpoint: string, body: unknown) =>
    baseFetch<T>(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  /**
   * PUT request
   */
  put: <T>(endpoint: string, body: unknown) =>
    baseFetch<T>(endpoint, {
      method: "PUT",
      body: JSON.stringify(body),
    }),

  /**
   * DELETE request
   */
  delete: <T>(endpoint: string) =>
    baseFetch<T>(endpoint, { method: "DELETE" }),
};

// ============================================
// TYPE-SAFE API FUNCTIONS
// ============================================

import {
  WeeklyTimesheet,
  WeekDetails,
  TimesheetEntry,
  TimesheetFilters,
  SortConfig,
  EntryFormData,
} from "@/types";
import { API_ENDPOINTS } from "@/constants";

/**
 * Fetch paginated timesheets
 */
export async function fetchTimesheets(
  page: number = 1,
  perPage: number = 5,
  filters?: TimesheetFilters,
  sort?: SortConfig
): Promise<PaginatedResponse<WeeklyTimesheet>> {
  return api.get<PaginatedResponse<WeeklyTimesheet>>(API_ENDPOINTS.TIMESHEETS, {
    page,
    perPage,
    status: filters?.status !== "ALL" ? filters?.status : undefined,
    dateFrom: filters?.dateFrom,
    dateTo: filters?.dateTo,
    sortBy: sort?.column,
    sortDir: sort?.direction,
  });
}

/**
 * Fetch single week details with entries
 */
export async function fetchWeekDetails(weekId: string): Promise<ApiResponse<WeekDetails>> {
  return api.get<ApiResponse<WeekDetails>>(API_ENDPOINTS.TIMESHEET_DETAIL(weekId));
}

/**
 * Create new entry
 */
export async function createEntry(
  weekId: string,
  date: string,
  data: EntryFormData
): Promise<ApiResponse<TimesheetEntry>> {
  return api.post<ApiResponse<TimesheetEntry>>(API_ENDPOINTS.ENTRIES, {
    weekId,
    date,
    ...data,
  });
}

/**
 * Update existing entry
 */
export async function updateEntry(
  entryId: string,
  data: Partial<EntryFormData>
): Promise<ApiResponse<TimesheetEntry>> {
  return api.put<ApiResponse<TimesheetEntry>>(API_ENDPOINTS.ENTRY_DETAIL(entryId), data);
}

/**
 * Delete entry
 */
export async function deleteEntry(entryId: string): Promise<ApiResponse<null>> {
  return api.delete<ApiResponse<null>>(API_ENDPOINTS.ENTRY_DETAIL(entryId));
}