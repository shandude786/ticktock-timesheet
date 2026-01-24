import { cn } from "@/lib/utils";
import { TimesheetStatus } from "@/types";

interface BadgeProps {
  status: TimesheetStatus;
  className?: string;
}

const statusStyles: Record<TimesheetStatus, string> = {
  COMPLETED: "bg-green-100 text-green-700",
  INCOMPLETE: "bg-yellow-100 text-yellow-700",
  MISSING: "bg-red-100 text-red-700",
};

export default function Badge({ status, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium uppercase",
        statusStyles[status],
        className
      )}
    >
      {status}
    </span>
  );
}