"use client";

import { WeeklyTimesheet, SortConfig, SortColumn } from "@/types";
import { Badge } from "@/components/ui";
import { formatDateRange } from "@/lib/utils";
import { STATUS_CONFIG, ROUTES } from "@/constants";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface TimesheetTableProps {
  timesheets: WeeklyTimesheet[];
  sort: SortConfig;
  onSortChange: (sort: SortConfig) => void;
  isLoading?: boolean;
}

export default function TimesheetTable({
  timesheets,
  sort,
  onSortChange,
  isLoading,
}: TimesheetTableProps) {
  const handleSort = (column: SortColumn) => {
    if (sort.column === column) {
      onSortChange({
        column,
        direction: sort.direction === "asc" ? "desc" : "asc",
      });
    } else {
      onSortChange({ column, direction: "asc" });
    }
  };

  const SortIcon = ({ column }: { column: SortColumn }) => {
    if (sort.column !== column) {
      return <ArrowUpDown className="w-4 h-4 ml-1 text-gray-400" />;
    }
    return sort.direction === "asc" ? (
      <ArrowUp className="w-4 h-4 ml-1 text-gray-700" />
    ) : (
      <ArrowDown className="w-4 h-4 ml-1 text-gray-700" />
    );
  };

  // Mobile Card View
  const MobileView = () => (
    <div className="md:hidden space-y-4 p-4">
      {timesheets.length === 0 ? (
        <p className="text-center text-gray-500 py-8">No timesheets found</p>
      ) : (
        timesheets.map((timesheet) => (
          <div
            key={timesheet.id}
            className="bg-gray-50 rounded-lg p-4 space-y-3"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Week {timesheet.weekNumber}
                </p>
                <p className="text-sm text-gray-500">
                  {formatDateRange(timesheet.startDate, timesheet.endDate)}
                </p>
              </div>
              <Badge status={timesheet.status} />
            </div>
            <div className="pt-2 border-t border-gray-200">
              <Link
                href={ROUTES.TIMESHEET_DETAIL(timesheet.id)}
                className="text-sm font-medium text-primary-600"
              >
                {STATUS_CONFIG[timesheet.status].actionLabel} →
              </Link>
            </div>
          </div>
        ))
      )}
    </div>
  );

  // Desktop Table View
  const DesktopView = () => (
    <div className="hidden md:block overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4">
              <button
                onClick={() => handleSort("weekNumber")}
                className="flex items-center text-xs font-semibold text-gray-500 uppercase tracking-wider hover:text-gray-700"
              >
                Week #
                <SortIcon column="weekNumber" />
              </button>
            </th>
            <th className="text-left py-3 px-4">
              <button
                onClick={() => handleSort("startDate")}
                className="flex items-center text-xs font-semibold text-gray-500 uppercase tracking-wider hover:text-gray-700"
              >
                Date
                <SortIcon column="startDate" />
              </button>
            </th>
            <th className="text-left py-3 px-4">
              <button
                onClick={() => handleSort("status")}
                className="flex items-center text-xs font-semibold text-gray-500 uppercase tracking-wider hover:text-gray-700"
              >
                Status
                <SortIcon column="status" />
              </button>
            </th>
            <th className="text-right py-3 px-4">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Actions
              </span>
            </th>
          </tr>
        </thead>
        <tbody className={cn(isLoading && "opacity-50")}>
          {timesheets.length === 0 ? (
            <tr>
              <td colSpan={4} className="py-12 text-center text-gray-500">
                No timesheets found
              </td>
            </tr>
          ) : (
            timesheets.map((timesheet) => (
              <tr
                key={timesheet.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="py-4 px-4">
                  <span className="text-sm font-medium text-gray-900">
                    {timesheet.weekNumber}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm text-gray-600">
                    {formatDateRange(timesheet.startDate, timesheet.endDate)}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <Badge status={timesheet.status} />
                </td>
                <td className="py-4 px-4 text-right">
                  <Link
                    href={ROUTES.TIMESHEET_DETAIL(timesheet.id)}
                    className="text-sm font-medium text-primary-600 hover:text-primary-700"
                  >
                    {STATUS_CONFIG[timesheet.status].actionLabel}
                  </Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <>
      <MobileView />
      <DesktopView />
    </>
  );
}
