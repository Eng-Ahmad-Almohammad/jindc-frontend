import { DateSegmentCounterProps, cn } from "@workspace/ui";
import { ChevronDown, ChevronUp } from "lucide-react";
import React from "react";

export function DateSegmentCounter({
  value,
  label,
  lang,
  className,
  onIncrement,
  onDecrement,
  disabled = false,
}: DateSegmentCounterProps) {
  const formattedValue =
    typeof value === "string"
      ? value
      : value.toLocaleString("en-US", {
          maximumFractionDigits: 0,
          useGrouping: false,
        });

  const displayLabel = label;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-1 font-sans",
        className,
      )}
      dir={lang === "ar" ? "rtl" : "ltr"}
      aria-label={displayLabel}
    >
      <ChevronUp
        className={cn(
          "rounded-full p-1 size-5",
          disabled
            ? "bg-gray-3 text-gray-5 cursor-not-allowed opacity-50"
            : "bg-green-1 text-white cursor-pointer",
        )}
        onClick={disabled ? undefined : onIncrement}
      />

      <p className="text-md font-semibold text-black whitespace-nowrap dark:text-gray-6">
        {formattedValue}
      </p>

      <ChevronDown
        className={cn(
          "rounded-full p-1 size-5",
          disabled
            ? "bg-gray-3 text-gray-5 cursor-not-allowed opacity-50"
            : "bg-green-1 text-white cursor-pointer",
        )}
        onClick={disabled ? undefined : onDecrement}
      />
    </div>
  );
}
