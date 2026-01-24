"use client";

import { useState } from "react";
import { useTimesheets } from "@/hooks/useTimesheets";
import TimesheetTable from "@/components/timesheets/TimesheetTable";
import TimesheetFilters from "@/components/timesheets/TimesheetFilters";
import { Pagination, Select, Spinner } from "@/components/ui";
import { TimesheetFilters as FilterType, SortConfig } from "@/types";
import { DEFAULT_PER_PAGE, PER_PAGE_OPTIONS } from "@/constants";

export default function TimesheetsPage() {
  // State
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(DEFAULT_PER_PAGE);
  const [filters, setFilters] = useState<FilterType>({ status: "ALL" });
  const [sort, setSort] = useState<SortConfig>({
    column: "weekNumber",
    direction: "asc",
  });

  // Fetch data
  const { timesheets, pagination, isLoading, error } = useTimesheets(
    page,
    perPage,
    filters,
    sort
  );

  // Handlers
  const handleFilterChange = (newFilters: FilterType) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page on filter change
  };

  const handleSortChange = (newSort: SortConfig) => {
    setSort(newSort);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handlePerPageChange = (newPerPage: number) => {
    setPerPage(newPerPage);
    setPage(1); // Reset to first page on per page change
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Your Timesheets</h1>
      </div>

      {/* Card Container */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Filters */}
        <div className="p-4 border-b border-gray-200">
          <TimesheetFilters filters={filters} onFilterChange={handleFilterChange} />
        </div>

        {/* Table */}
        {error ? (
          <div className="p-8 text-center text-red-600">{error}</div>
        ) : isLoading && timesheets.length === 0 ? (
          <div className="p-8 flex justify-center">
            <Spinner size="lg" />
          </div>
        ) : (
          <TimesheetTable
            timesheets={timesheets}
            sort={sort}
            onSortChange={handleSortChange}
            isLoading={isLoading}
          />
        )}

        {/* Pagination */}
        {pagination && pagination.totalPages > 0 && (
          <div className="p-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Per Page Selector */}
            <div className="flex items-center gap-2">
              <Select
                value={String(perPage)}
                onChange={(e) => handlePerPageChange(Number(e.target.value))}
                options={PER_PAGE_OPTIONS}
                className="w-32"
              />
            </div>

            {/* Pagination Controls */}
            <Pagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </div>
  );
}