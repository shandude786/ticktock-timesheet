"use client";

import { WeekDetails, TimesheetEntry, ModalState } from "@/types";
import { ProgressBar } from "@/components/ui";
import { formatDateRange, getDaysInWeek } from "@/lib/utils";
import DaySection from "./DaySection";

interface WeeklyListViewProps {
  weekDetails: WeekDetails;
  onAddTask: (date: string) => void;
  onEditTask: (entry: TimesheetEntry) => void;
  onDeleteTask: (entryId: string) => void;
}

export default function WeeklyListView({
  weekDetails,
  onAddTask,
  onEditTask,
  onDeleteTask,
}: WeeklyListViewProps) {
  const { week, entriesByDate } = weekDetails;

  // Get all days in the week
  const days = getDaysInWeek(week.startDate, week.endDate);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              This week&apos;s timesheet
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {formatDateRange(week.startDate, week.endDate)}
            </p>
          </div>

          {/* Progress */}
          <div className="w-64">
            <ProgressBar current={week.totalHours} />
          </div>
        </div>
      </div>
      {/* Day Sections */}
      <div className="p-6">
        {days.map((date) => (
          <DaySection
            key={date}
            date={date}
            entries={entriesByDate[date] || []}
            onAddTask={onAddTask}
            onEditTask={onEditTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>
    </div>
  );
}
