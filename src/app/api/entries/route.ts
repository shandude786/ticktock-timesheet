import { NextRequest, NextResponse } from "next/server";
import { mockEntries, addEntry } from "@/data/entries";
import { mockTimesheets } from "@/data/timesheets";
import { TimesheetEntry } from "@/types";
import { generateId, calculateStatus } from "@/lib/utils";
import { PROJECTS } from "@/constants";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { weekId, date, projectId, workType, taskDescription, hours } = body;

    // Validate required fields
    if (!weekId || !date || !projectId || !workType || !taskDescription || hours === undefined) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Find project name
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) {
      return NextResponse.json(
        { success: false, error: "Invalid project" },
        { status: 400 }
      );
    }

    // Create new entry
    const newEntry: TimesheetEntry = {
      id: generateId("entry"),
      weekId,
      date,
      projectId,
      projectName: project.name,
      workType,
      taskDescription,
      hours,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Add to mock data
    addEntry(newEntry);

    // Update week total hours and status
    updateWeekTotals(weekId);

    return NextResponse.json({
      success: true,
      data: newEntry,
      message: "Entry created successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create entry" },
      { status: 500 }
    );
  }
}

// Helper to update week totals
function updateWeekTotals(weekId: string) {
  const weekIndex = mockTimesheets.findIndex((w) => w.id === weekId);
  if (weekIndex === -1) return;

  const weekEntries = mockEntries.filter((e) => e.weekId === weekId);
  const totalHours = weekEntries.reduce((sum, e) => sum + e.hours, 0);

  mockTimesheets[weekIndex].totalHours = totalHours;
  mockTimesheets[weekIndex].status = calculateStatus(totalHours);
}