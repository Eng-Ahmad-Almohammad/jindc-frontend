import { CarouselSlideProps, cn } from "@workspace/ui";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";

export function CarouselSlide({ children, className, id }: CarouselSlideProps) {
  return (
    <div id={id} data-slot="carousel-slide" className={cn("", className)}>
      {children}
    </div>
  );
}

export function ArrowBtn({
  dir,
  onClick,
  disabled = false,
}: {
  dir: "left" | "right";
  onClick: () => void;
  disabled?: boolean;
}) {
  const Icon = dir === "left" ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      aria-label={`${dir}-arrow-button`}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "rounded-full p-2 border rtl:rotate-180",
        disabled
          ? "opacity-50 cursor-not-allowed"
          : "cursor-pointer hover:opacity-60 transition",
      )}
    >
      <Icon className="size-5" />
    </button>
  );
}

export function NextArrow({
  onClick,
  disabled,
}: {
  onClick: () => void;
  disabled?: boolean;
}) {
  return <ArrowBtn dir="right" onClick={onClick} disabled={disabled} />;
}

export function PrevArrow({
  onClick,
  disabled,
}: {
  onClick: () => void;
  disabled?: boolean;
}) {
  return <ArrowBtn dir="left" onClick={onClick} disabled={disabled} />;
}
