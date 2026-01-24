"use client";

import { Select } from "@/components/ui";
import { STATUS_FILTER_OPTIONS } from "@/constants";
import { TimesheetFilters as FilterType } from "@/types";

interface TimesheetFiltersProps {
  filters: FilterType;
  onFilterChange: (filters: FilterType) => void;
}

export default function TimesheetFilters({
  filters,
  onFilterChange,
}: TimesheetFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {/* Date Range Filter */}
      <div className="flex items-center gap-2">
        <input
          type="date"
          value={filters.dateFrom || ""}
          onChange={(e) =>
            onFilterChange({ ...filters, dateFrom: e.target.value || undefined })
          }
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
          placeholder="From"
        />
        <span className="text-gray-400">-</span>
        <input
          type="date"
          value={filters.dateTo || ""}
          onChange={(e) =>
            onFilterChange({ ...filters, dateTo: e.target.value || undefined })
          }
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
          placeholder="To"
        />
      </div>

      {/* Status Filter */}
      <Select
        value={filters.status || "ALL"}
        onChange={(e) =>
          onFilterChange({
            ...filters,
            status: e.target.value as FilterType["status"],
          })
        }
        options={STATUS_FILTER_OPTIONS}
        className="w-40"
      />
    </div>
  );
}