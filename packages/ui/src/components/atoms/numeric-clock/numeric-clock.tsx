import { NumericClockProps, cn } from "@workspace/ui";
import React from "react";

export function NumericClock({
    className,
    total,
    minDigits = 1,
}: NumericClockProps) {
    const totalString = total.toLocaleString("en-US", {
        maximumFractionDigits: 0,
    });

    const digits = totalString.split("");

    return (
        <div className={cn("flex justify-end", className)} dir="ltr">
            <div className="flex w-full justify-center gap-1 rounded-2xl px-4 py-2">
                {Array.from({ length: Math.max(minDigits, digits.length) }).map(
                    (_, index) => {
                        const digit = digits[digits.length - 1 - index];
                        const displayChar = digit ?? "0";
                        const isComma = displayChar === ",";

                        return (
                            <div
                                key={`${index}-${displayChar}`}
                                className={cn(
                                    "flex flex-1 max-w-9 h-12 items-center justify-center rounded-lg bg-green-1 text-xl font-semibold text-white",
                                    isComma &&
                                    "w-4 border-none bg-transparent text-emerald-800",
                                )}
                            >
                                {displayChar}
                            </div>
                        );
                    },
                ).reverse()}
            </div>
        </div>
    );
}