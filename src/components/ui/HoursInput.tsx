"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface HoursInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label?: string;
  error?: string;
}

export default function HoursInput({
  value,
  onChange,
  min = 1,
  max = 24,
  label,
  error,
}: HoursInputProps) {
  const handleDecrement = () => {
    if (value > min) onChange(value - 1);
  };

  const handleIncrement = () => {
    if (value < max) onChange(value + 1);
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {label}
        </label>
      )}
      <div className="flex items-center gap-0">
        <button
          type="button"
          onClick={handleDecrement}
          disabled={value <= min}
          className={cn(
            "flex items-center justify-center w-10 h-10",
            "bg-gray-900 text-white rounded-l-lg",
            "hover:bg-gray-800 transition-colors",
            "disabled:bg-gray-300 disabled:cursor-not-allowed"
          )}
        >
          <Minus className="w-4 h-4" />
        </button>
        <div className="flex items-center justify-center w-14 h-10 bg-gray-100 text-gray-900 font-medium">
          {value}
        </div>
        <button
          type="button"
          onClick={handleIncrement}
          disabled={value >= max}
          className={cn(
            "flex items-center justify-center w-10 h-10",
            "bg-gray-900 text-white rounded-r-lg",
            "hover:bg-gray-800 transition-colors",
            "disabled:bg-gray-300 disabled:cursor-not-allowed"
          )}
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
      {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}
    </div>
  );
}