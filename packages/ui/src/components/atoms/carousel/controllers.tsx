import { ArrowProps, BaseArrowProps, cn } from "@workspace/ui";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";

export function ArrowBtn({ dir, onClick, disabled = false }: BaseArrowProps) {
  const Icon = dir === "left" ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      aria-label={`${dir}-arrow-button`}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "rounded-full absolute  p-2 border rtl:rotate-180",
        dir === "left" ? "right-[-42px]" : "left-[-42px]",
        disabled
          ? "opacity-50 cursor-not-allowed"
          : "cursor-pointer hover:opacity-60 transition",
      )}
    >
      <Icon className="size-3" />
    </button>
  );
}

export function NextArrow({ onClick, className, disabled }: ArrowProps) {
  return (
    <ArrowBtn
      dir="right"
      onClick={onClick}
      disabled={disabled}
      className={cn(className, "left-[-42px]")}
    />
  );
}

export function PrevArrow({ onClick, className, disabled }: ArrowProps) {
  return (
    <ArrowBtn
      dir="left"
      onClick={onClick}
      disabled={disabled}
      className={cn(className, "right-[-42px]")}
    />
  );
}
