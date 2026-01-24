"use client";

import { useState, useEffect, useCallback } from "react";
import { WeekDetails } from "@/types";
import { API_ENDPOINTS } from "@/constants";

interface UseWeekDetailsReturn {
  weekDetails: WeekDetails | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useWeekDetails(weekId: string): UseWeekDetailsReturn {
  const [weekDetails, setWeekDetails] = useState<WeekDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWeekDetails = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(API_ENDPOINTS.TIMESHEET_DETAIL(weekId));
      const data = await response.json();

      if (data.success) {
        setWeekDetails(data.data);
      } else {
        setError(data.error || "Failed to fetch week details");
      }
    } catch (err) {
      setError("Failed to fetch week details");
    } finally {
      setIsLoading(false);
    }
  }, [weekId]);

  useEffect(() => {
    fetchWeekDetails();
  }, [fetchWeekDetails]);

  return {
    weekDetails,
    isLoading,
    error,
    refetch: fetchWeekDetails,
  };
}
