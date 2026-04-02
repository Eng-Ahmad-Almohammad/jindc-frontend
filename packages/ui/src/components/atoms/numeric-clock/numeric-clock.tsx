"use client";

import { NumericClockProps, cn, useAnimatedNumber } from "@workspace/ui";
import React, { useMemo } from "react";

export function NumericClock({
  className,
  total,
  minDigits = 1,
  animateCount = true,
  animationDurationMs = 5000,
  classNames,
}: NumericClockProps) {
  const displayTotal = useAnimatedNumber(
    total,
    animateCount,
    animationDurationMs,
  );

  const totalString = displayTotal.toLocaleString("en-US", {
    maximumFractionDigits: 0,
  });

  const digits = totalString.split("");

  const isLarge = useMemo(() => digits.length > 10, [digits]);

  return (
    <div
      className={cn("flex justify-center", classNames?.base, className)}
      dir="ltr"
    >
      <div
        className={cn(
          "flex justify-center w-full flex-nowrap gap-2 rounded-2xl",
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
                  "flex h-15 items-center justify-center rounded-lg bg-green-1 text-4xl font-semibold text-white",
                  isComma
                    ? "border-none bg-transparent text-emerald-800"
                    : isLarge
                      ? "min-w-7 px-2"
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
