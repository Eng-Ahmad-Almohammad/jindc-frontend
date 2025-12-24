import { CarouselSlideProps, cn, useCarousel } from "@workspace/ui";
import React, { useMemo } from "react";

export function CarouselSlide({
  children,
  className,
  activeClassName,
  id,
}: CarouselSlideProps) {
  const { selectedKey, setSelectedKey } = useCarousel();

  const isSelected = useMemo(() => selectedKey === id, [selectedKey, id]);

  return (
    <div
      id={id}
      data-slot="carousel-slide"
      data-active={isSelected}
      className={cn(
        "relative transition-colors",
        setSelectedKey && "cursor-pointer",
        className,
        isSelected && activeClassName,
      )}
      onClick={() => {
        if (setSelectedKey) {
          setSelectedKey(isSelected ? null : id);
       }
       
      }}
    >
      {children}
    </div>
  );
}
