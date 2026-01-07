import { NumericClockProps, cn } from "@workspace/ui";
import React from "react";

export function NumericClock({
  className,
  total,
  minDigits = 1,
  classNames,
}: NumericClockProps) {
  const totalString = total.toLocaleString("en-US", {
    maximumFractionDigits: 0,
  });

  const digits = totalString.split("");

  return (
    <div
      className={cn("flex justify-end", classNames?.base, className)}
      dir="ltr"
    >
      <div
        className={cn(
          "flex w-full justify-between flex-wrap gap-1 rounded-2xl pt-2",
          classNames?.innerWrapper,
        )}
      >
        {Array.from({ length: Math.max(minDigits, digits.length) })
          .map((_, index) => {
            const digit = digits[digits.length - 1 - index];
            const displayChar = digit ?? "0";
            const isComma = displayChar === ",";

            return (
              <div
                key={`${index}-${displayChar}`}
                className={cn(
                  "flex  h-15 items-center justify-center rounded-lg bg-green-1  text-4xl font-semibold text-white",
                  isComma
                    ? "border-none bg-transparent text-emerald-800"
                    : "min-w-9 px-2",
                  isComma ? classNames?.comma : classNames?.digit,
                )}
              >
                {displayChar}
              </div>
            );
          })
          .reverse()}
      </div>
    </div>
  );
}
