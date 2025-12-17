"use client";

import {
  CarouselProps,
  NextArrow,
  PrevArrow,
  cn,
  getIdFromReactNode,
  useCarouselHelper,
} from "@workspace/ui";
import { motion } from "framer-motion";
import React from "react";

const slideVariants = {
  enter: { opacity: 0, scale: 0.98 },
  center: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.98 },
} as const;

/**
 * @usage
 * ```typescript
 * const slides = [
 *   { id: "1", content: "slide 1" },
 *   { id: "2", content: "slide 2" },
 *   { id: "3", content: "slide 3" },
 *   { id: "4", content: "slide 4" },
 * ];
 *
 * <Carousel visibleSlides={2} step={2}>
 *   {slides.map((slide) => (
 *     <CarouselSlide key={slide.id} id={slide.id}>
 *       {slide.content}
 *     </CarouselSlide>
 *   ))}
 * </Carousel>
 * ```
 */
export function Carousel({ className, ...props }: CarouselProps) {
  const {
    count,
    visibleSlidesCount,
    onMouseEnter,
    onMouseLeave,
    onPointerDown,
    onPointerUp,
    next,
    prev,
    canGoNext,
    canGoPrev,
    index,
    transition,
    currentSlides,
  } = useCarouselHelper(props);

  if (count === 0) return null;

  return (
    <section
      className={cn("relative w-full overflow-hidden my-5", className)}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      data-slot="carousel"
    >
      {/* <div className={cn("absolute inset-0")} /> */}

      <div className="relative mx-auto flex size-full items-center justify-center gap-6 px-4 text-center">
        {count > visibleSlidesCount && (
          <PrevArrow onClick={prev} disabled={!canGoPrev} />
        )}

        <motion.div
          key={index}
          role="tabpanel"
          aria-roledescription="slide"
          aria-label={`Slides ${index + 1} to ${Math.min(index + visibleSlidesCount, count)} of ${count}`}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={transition}
          className="w-full"
        >
          <div
            className="grid gap-4"
            style={{
              gridTemplateColumns: `repeat(${visibleSlidesCount}, 1fr)`,
            }}
          >
            {currentSlides.map((slide, i) => (
              <div key={getIdFromReactNode(slide) ?? index + i}>{slide}</div>
            ))}
          </div>
        </motion.div>

        {count > visibleSlidesCount && (
          <NextArrow onClick={next} disabled={!canGoNext} />
        )}
      </div>
    </section>
  );
}
