import { NextRequest, NextResponse } from "next/server";
import { getEntryById, updateEntry, deleteEntry, mockEntries } from "@/data/entries";
import { mockTimesheets } from "@/data/timesheets";
import { PROJECTS } from "@/constants";
import { calculateStatus } from "@/lib/utils";

// UPDATE entry
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ entryId: string }> }
) {
  try {
    const { entryId } = await params;
    const body = await request.json();

    // Check if entry exists
    const existingEntry = getEntryById(entryId);
    if (!existingEntry) {
      return NextResponse.json(
        { success: false, error: "Entry not found" },
        { status: 404 }
      );
    }

    // If projectId is being updated, get project name
    let updates = { ...body };
    if (body.projectId) {
      const project = PROJECTS.find((p) => p.id === body.projectId);
      if (project) {
        updates.projectName = project.name;
      }
    }

    // Update entry
    const updatedEntry = updateEntry(entryId, updates);

    // Update week totals
    updateWeekTotals(existingEntry.weekId);

    return NextResponse.json({
      success: true,
      data: updatedEntry,
      message: "Entry updated successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to update entry" },
      { status: 500 }
    );
  }
}

// DELETE entry
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ entryId: string }> }
) {
  try {
    const { entryId } = await params;

    // Check if entry exists
    const existingEntry = getEntryById(entryId);
    if (!existingEntry) {
      return NextResponse.json(
        { success: false, error: "Entry not found" },
        { status: 404 }
      );
    }

    const weekId = existingEntry.weekId;

    // Delete entry
    const deleted = deleteEntry(entryId);

    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Failed to delete entry" },
        { status: 500 }
      );
    }

    // Update week totals
    updateWeekTotals(weekId);

    return NextResponse.json({
      success: true,
      message: "Entry deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to delete entry" },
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