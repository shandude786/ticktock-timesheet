"use client";

import { TimesheetEntry } from "@/types";
import { DropdownMenu } from "@/components/ui";
import { Edit, Trash2 } from "lucide-react";

interface TaskCardProps {
  entry: TimesheetEntry;
  onEdit: (entry: TimesheetEntry) => void;
  onDelete: (entryId: string) => void;
}

export default function TaskCard({ entry, onEdit, onDelete }: TaskCardProps) {
  const menuItems = [
    {
      label: "Edit",
      icon: <Edit className="w-4 h-4" />,
      onClick: () => onEdit(entry),
    },
    {
      label: "Delete",
      icon: <Trash2 className="w-4 h-4" />,
      onClick: () => onDelete(entry.id),
      variant: "danger" as const,
    },
  ];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 px-4 bg-white rounded-lg border border-gray-100 hover:border-gray-200 transition-colors gap-3">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">
          {entry.taskDescription}
        </p>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-4">
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500 whitespace-nowrap">
            {entry.hours} hrs
          </span>
          <span className="text-xs px-2 py-1 bg-primary-50 text-primary-700 rounded font-medium whitespace-nowrap">
            {entry.projectName}
          </span>
        </div>
        <DropdownMenu items={menuItems} />
      </div>
    </div>
  );
}