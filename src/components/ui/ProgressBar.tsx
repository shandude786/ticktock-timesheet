import { cn } from "@/lib/utils";
import { HOURS_PER_WEEK } from "@/constants";

interface ProgressBarProps {
  current: number;
  total?: number;
  className?: string;
}

export default function ProgressBar({
  current,
  total = HOURS_PER_WEEK,
  className,
}: ProgressBarProps) {
  const percentage = Math.min(Math.round((current / total) * 100), 100);

  const getColor = () => {
    if (percentage >= 100) return "bg-green-500";
    if (percentage >= 50) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-300", getColor())}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="text-sm font-medium text-gray-600 whitespace-nowrap">
        {current}/{total} hrs
      </span>
      <span className="text-sm text-gray-400">{percentage}%</span>
    </div>
  );
}