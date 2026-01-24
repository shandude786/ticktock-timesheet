"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useWeekDetails } from "@/hooks/useWeekDetails";
import WeeklyListView from "@/components/timesheets/WeeklyListView";
import AddEditEntryModal from "@/components/timesheets/AddEditEntryModal";
import { Spinner, Button } from "@/components/ui";
import { TimesheetEntry, ModalState } from "@/types";
import { API_ENDPOINTS, ROUTES } from "@/constants";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function WeekDetailPage() {
  const params = useParams();
  const router = useRouter();
  const weekId = params.weekId as string;

  // Fetch week details
  const { weekDetails, isLoading, error, refetch } = useWeekDetails(weekId);

  // Modal state
  const [modalState, setModalState] = useState<ModalState>({
    isOpen: false,
    mode: "add",
    selectedEntry: undefined,
    selectedDate: undefined,
  });

  // Handlers
  const handleAddTask = (date: string) => {
    setModalState({
      isOpen: true,
      mode: "add",
      selectedEntry: undefined,
      selectedDate: date,
    });
  };

  const handleEditTask = (entry: TimesheetEntry) => {
    setModalState({
      isOpen: true,
      mode: "edit",
      selectedEntry: entry,
      selectedDate: entry.date,
    });
  };

  const handleDeleteTask = async (entryId: string) => {
    if (!confirm("Are you sure you want to delete this entry?")) return;

    try {
      const response = await fetch(API_ENDPOINTS.ENTRY_DETAIL(entryId), {
        method: "DELETE",
      });

      const data = await response.json();

      if (data.success) {
        refetch();
      } else {
        alert(data.error || "Failed to delete entry");
      }
    } catch (err) {
      alert("Failed to delete entry");
    }
  };

  const handleModalSubmit = async (formData: {
    projectId: string;
    workType: string;
    taskDescription: string;
    hours: number;
  }) => {
    try {
      if (modalState.mode === "add") {
        // Create new entry
        const response = await fetch(API_ENDPOINTS.ENTRIES, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            weekId,
            date: modalState.selectedDate,
            ...formData,
          }),
        });

        const data = await response.json();

        if (!data.success) {
          throw new Error(data.error);
        }
      } else {
        // Update existing entry
        const response = await fetch(
          API_ENDPOINTS.ENTRY_DETAIL(modalState.selectedEntry!.id),
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
          },
        );

        const data = await response.json();

        if (!data.success) {
          throw new Error(data.error);
        }
      }

      refetch();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to save entry");
      throw err;
    }
  };

  const handleCloseModal = () => {
    setModalState({
      isOpen: false,
      mode: "add",
      selectedEntry: undefined,
      selectedDate: undefined,
    });
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-center py-12">
          <Spinner size="lg" />
        </div>
      </div>
    );
  }

  // Error state
  if (error || !weekDetails) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <p className="text-red-600 mb-4">{error || "Week not found"}</p>
          <Link href={ROUTES.DASHBOARD}>
            <Button variant="secondary">Back to Timesheets</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <div className="mb-6">
        <Link
          href={ROUTES.DASHBOARD}
          className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Timesheets
        </Link>
      </div>

      {/* Weekly List View */}
      <WeeklyListView
        weekDetails={weekDetails}
        onAddTask={handleAddTask}
        onEditTask={handleEditTask}
        onDeleteTask={handleDeleteTask}
      />

      {/* Add/Edit Modal */}
      <AddEditEntryModal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        mode={modalState.mode}
        entry={modalState.selectedEntry}
        date={modalState.selectedDate || ""}
        weekId={weekId}
        onSubmit={handleModalSubmit}
      />
    </div>
  );
}
