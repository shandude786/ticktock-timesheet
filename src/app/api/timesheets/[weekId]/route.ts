import { NextRequest, NextResponse } from "next/server";
import { getTimesheetById } from "@/data/timesheets";
import { getEntriesByWeekId } from "@/data/entries";
import { groupBy } from "@/lib/utils";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ weekId: string }> }
) {
  try {
    const { weekId } = await params;

    // Get timesheet
    const week = getTimesheetById(weekId);

    if (!week) {
      return NextResponse.json(
        { success: false, error: "Timesheet not found" },
        { status: 404 }
      );
    }

    // Get entries for this week
    const entries = getEntriesByWeekId(weekId);

    // Group entries by date
    const entriesByDate = groupBy(entries, (entry) => entry.date);

    return NextResponse.json({
      success: true,
      data: {
        week,
        entries,
        entriesByDate,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch timesheet details" },
      { status: 500 }
    );
  }
}