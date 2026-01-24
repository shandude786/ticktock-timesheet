import { NextRequest, NextResponse } from "next/server";
import { mockTimesheets } from "@/data/timesheets";
import { WeeklyTimesheet, TimesheetStatus } from "@/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // Pagination params
    const page = parseInt(searchParams.get("page") || "1");
    const perPage = parseInt(searchParams.get("perPage") || "5");

    // Filter params
    const status = searchParams.get("status") as TimesheetStatus | "ALL" | null;
    const dateFrom = searchParams.get("dateFrom");
    const dateTo = searchParams.get("dateTo");

    // Sort params
    const sortBy = searchParams.get("sortBy") || "weekNumber";
    const sortDir = searchParams.get("sortDir") || "asc";

    // Start with all timesheets
    let filtered: WeeklyTimesheet[] = [...mockTimesheets];

    // Apply status filter
    if (status && status !== "ALL") {
      filtered = filtered.filter((t) => t.status === status);
    }

    // Apply date range filter
    if (dateFrom) {
      filtered = filtered.filter((t) => t.startDate >= dateFrom || t.endDate >= dateFrom);
    }
    if (dateTo) {
      filtered = filtered.filter((t) => t.startDate <= dateTo || t.endDate <= dateTo);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case "weekNumber":
          comparison = a.weekNumber - b.weekNumber;
          break;
        case "startDate":
          comparison = a.startDate.localeCompare(b.startDate);
          break;
        case "status":
          const statusOrder = { COMPLETED: 1, INCOMPLETE: 2, MISSING: 3 };
          comparison = statusOrder[a.status] - statusOrder[b.status];
          break;
        default:
          comparison = a.weekNumber - b.weekNumber;
      }

      return sortDir === "desc" ? -comparison : comparison;
    });

    // Calculate pagination
    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / perPage);
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    const paginatedData = filtered.slice(startIndex, endIndex);

    return NextResponse.json({
      success: true,
      data: paginatedData,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems,
        perPage,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch timesheets" },
      { status: 500 }
    );
  }
}