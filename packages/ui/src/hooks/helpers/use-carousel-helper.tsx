"use client";

import { CarouselProps, CarouselSlide } from "@workspace/ui";
import { easeOut } from "framer-motion";
import {
  Children,
  ReactNode,
  isValidElement,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export function useCarouselHelper({
  autoPlay = false,
  interval = 3000,
  loop = false,
  rtl,
  pauseOnHover = true,
  children,
  visibleSlides = 1,
  step = 1,
  onIndexChange,
}: CarouselProps) {
  const Slides = Children.toArray(children) as ReactNode[];

  const [index, setIndex] = useState(0);
  const onIndexChangeRef = useRef(onIndexChange);

  useEffect(() => {
    onIndexChangeRef.current = onIndexChange;
  }, [onIndexChange]);

  const dir = useMemo<"ltr" | "rtl">(() => {
    if (typeof document === "undefined") return "rtl";

    return (
      (rtl !== undefined
        ? rtl
          ? "rtl"
          : "ltr"
        : (document?.dir as "ltr" | "rtl")) || "ltr"
    );
  }, [rtl]);

  const isRTL = dir === "rtl";
  const count = Array.isArray(Slides) ? Slides.length : 0;

  const countRef = useRef(count);
  const timerRef = useRef<number | null>(null);
  const startX = useRef<number | null>(null);

  const transition = { duration: 0.35, ease: easeOut, delay: 0.1 };

  const visibleSlidesCount = Math.min(visibleSlides, count);

  const currentSlides = Array.from({ length: visibleSlidesCount }, (_, i) => {
    const slideIndex = (index + i) % count;
    return Slides[slideIndex];
  });

  useEffect(() => {
    countRef.current = count;
  }, [count]);

  useEffect(() => {
    if (count > 0) {
      onIndexChangeRef.current?.(index);
    }
  }, [count, index]);

  const goTo = useCallback(
    (next: number) => {
      const maxIdx = Math.max(0, count - visibleSlidesCount);
      if (loop) {
        setIndex((next + count) % count);
      } else {
        setIndex(Math.max(0, Math.min(next, maxIdx)));
      }
    },
    [count, loop, visibleSlidesCount],
  );

  const clearTimer = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const startTimer = useCallback(() => {
    if (!autoPlay || countRef.current <= visibleSlidesCount) return;
    clearTimer();
    timerRef.current = window.setInterval(() => {
      setIndex((i) => {
        const maxIdx = Math.max(0, countRef.current - visibleSlidesCount);
        return loop ? (i + 1) % countRef.current : Math.min(i + 1, maxIdx);
      });
    }, interval) as unknown as number;
  }, [autoPlay, interval, loop, visibleSlidesCount]);

  useEffect(() => {
    startTimer();
    return clearTimer;
  }, [startTimer]);

  const onMouseEnter = () => pauseOnHover && clearTimer();
  const onMouseLeave = () => pauseOnHover && startTimer();

  useEffect(() => {
    const onVis = () => {
      if (document.hidden) {
        clearTimer();
      } else {
        startTimer();
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [startTimer]);

  const next = useCallback(() => {
    goTo(index + step);
    startTimer();
  }, [goTo, index, startTimer, step]);

  const prev = useCallback(() => {
    goTo(index - step);
    startTimer();
  }, [goTo, index, startTimer, step]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        if (isRTL) {
          next();
        } else {
          prev();
        }
      } else if (e.key === "ArrowRight") {
        if (isRTL) {
          prev();
        } else {
          next();
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isRTL, next, prev]);

  useEffect(() => {
    if (count > 0) {
      Slides?.forEach((slide) => {
        if (isValidElement(slide) && slide?.type !== CarouselSlide)
          console.error(
            "Children of Carousel component must be all of type CarouselSlide",
          );
        return;
      });
    }
  }, [count, Slides]);

  const onPointerDown: React.PointerEventHandler<HTMLDivElement> = (e) => {
    startX.current = e.clientX;
  };

  const onPointerUp: React.PointerEventHandler<HTMLDivElement> = (e) => {
    if (startX.current == null) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 40) {
      if (dx > 0) {
        if (isRTL) {
          next();
        } else {
          prev();
        }
      } else {
        if (isRTL) {
          prev();
        } else {
          next();
        }
      }
    }
    startX.current = null;
  };

  const canGoPrev = loop || index > 0;
  const canGoNext = loop || index < Math.max(0, count - visibleSlidesCount);

  return {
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
  };
}
