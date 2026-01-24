"use client";

import { TimesheetEntry } from "@/types";
import { formatDate } from "@/lib/utils";
import TaskCard from "./TaskCard";
import { Plus } from "lucide-react";

interface DaySectionProps {
  date: string;
  entries: TimesheetEntry[];
  onAddTask: (date: string) => void;
  onEditTask: (entry: TimesheetEntry) => void;
  onDeleteTask: (entryId: string) => void;
}

export default function DaySection({
  date,
  entries,
  onAddTask,
  onEditTask,
  onDeleteTask,
}: DaySectionProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 py-6 border-b border-gray-100 last:border-0">
      {/* Date Label */}
      <div className="w-full sm:w-20 flex-shrink-0">
        <p className="text-sm font-medium text-gray-900">{formatDate(date)}</p>
      </div>

      {/* Tasks */}
      <div className="flex-1 space-y-3">
        {entries.map((entry) => (
          <TaskCard
            key={entry.id}
            entry={entry}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
          />
        ))}

        {/* Add Task Button */}
        <button
          onClick={() => onAddTask(date)}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-dashed border-gray-300 rounded-lg text-sm text-primary-600 font-medium hover:border-primary-400 hover:bg-primary-50 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add new task
        </button>
      </div>
    </div>
  );
}