"use client";

import { useState, useEffect, useCallback } from "react";
import {
  WeeklyTimesheet,
  TimesheetFilters,
  SortConfig,
  PaginatedResponse,
} from "@/types";
import { API_ENDPOINTS, DEFAULT_PER_PAGE } from "@/constants";

interface UseTimesheetsReturn {
  timesheets: WeeklyTimesheet[];
  pagination: PaginatedResponse<WeeklyTimesheet>["pagination"] | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useTimesheets(
  page: number = 1,
  perPage: number = DEFAULT_PER_PAGE,
  filters?: TimesheetFilters,
  sort?: SortConfig,
): UseTimesheetsReturn {
  const [timesheets, setTimesheets] = useState<WeeklyTimesheet[]>([]);
  const [pagination, setPagination] = useState<
    PaginatedResponse<WeeklyTimesheet>["pagination"] | null
  >(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTimesheets = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        page: String(page),
        perPage: String(perPage),
      });

      if (filters?.status && filters.status !== "ALL") {
        params.append("status", filters.status);
      }
      if (filters?.dateFrom) {
        params.append("dateFrom", filters.dateFrom);
      }
      if (filters?.dateTo) {
        params.append("dateTo", filters.dateTo);
      }
      if (sort?.column) {
        params.append("sortBy", sort.column);
        params.append("sortDir", sort.direction);
      }

      const response = await fetch(`${API_ENDPOINTS.TIMESHEETS}?${params}`);
      const data: PaginatedResponse<WeeklyTimesheet> = await response.json();

      if (data.success) {
        setTimesheets(data.data);
        setPagination(data.pagination);
      } else {
        setError("Failed to fetch timesheets");
      }
    } catch (err) {
      setError("Failed to fetch timesheets");
    } finally {
      setIsLoading(false);
    }
  }, [page, perPage, filters, sort]);

  useEffect(() => {
    fetchTimesheets();
  }, [fetchTimesheets]);

  return {
    timesheets,
    pagination,
    isLoading,
    error,
    refetch: fetchTimesheets,
  };
}
