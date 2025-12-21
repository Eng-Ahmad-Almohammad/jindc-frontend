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
}: DateSegmentCounterProps) {
  const formattedValue =
    typeof value === "string"
      ? value
      : lang === "ar"
        ? value.toLocaleString("ar-EG", {
            maximumFractionDigits: 0,
            useGrouping: false,
          })
        : value.toLocaleString("en-US", {
            maximumFractionDigits: 0,
            useGrouping: false,
          });

  const displayLabel = label;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 font-sans",
        className,
      )}
      dir={lang === "ar" ? "rtl" : "ltr"}
      aria-label={displayLabel}
    >
      <ChevronUp
        className="bg-green-1 text-white rounded-full p-1 size-5 cursor-pointer"
        onClick={onIncrement}
      />

      <p className="text-md font-semibold text-black whitespace-nowrap">
        {formattedValue}
      </p>

      <ChevronDown
        className="bg-green-1 text-white rounded-full p-1 size-5 cursor-pointer"
        onClick={onDecrement}
      />
    </div>
  );
}
