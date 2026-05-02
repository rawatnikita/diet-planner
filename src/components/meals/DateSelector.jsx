import { useMemo } from "react";
import { cn } from "@utils/cn";
import { formatDayLabel, formatDayNumber } from "@utils/formatters";

/**
 * Scrollable date selector component
 * Shows a week of dates with selection state
 *
 * @param {Object} props
 * @param {Date} props.selectedDate - Currently selected date
 * @param {Function} props.onSelectDate - Date selection handler
 * @param {Date} [props.weekStart] - Start of week (defaults to today)
 */
export function DateSelector({ selectedDate, onSelectDate, weekStart }) {
  // Generate week of dates
  const weekDays = useMemo(() => {
    const start = weekStart || new Date();
    start.setHours(0, 0, 0, 0);

    // Start from 2 days before to center today
    const days = [];
    for (let i = -2; i < 5; i++) {
      const date = new Date(start);
      date.setDate(date.getDate() + i);
      days.push(date);
    }
    return days;
  }, [weekStart]);

  return (
    <div className="flex gap-4 overflow-x-auto hide-scrollbar mb-10 pr-6">
      {weekDays.map((date) => {
        const isSelected = date.toDateString() === selectedDate.toDateString();

        return (
          <button
            key={date.toISOString()}
            onClick={() => onSelectDate(date)}
            className={cn(
              "flex flex-col items-center justify-center min-w-[64px] h-20 rounded-full transition-all duration-300",
              isSelected
                ? "bg-secondary-container text-on-secondary-container"
                : "bg-surface-container text-on-surface-variant",
            )}
          >
            <span
              className={cn(
                "text-[10px] font-bold",
                isSelected ? "opacity-100" : "opacity-40",
              )}
            >
              {formatDayLabel(date)}
            </span>
            <span className="text-xl font-extrabold">
              {formatDayNumber(date)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
