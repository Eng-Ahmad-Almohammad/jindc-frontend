"use client";

import { useEffect, useState } from "react";

/**
 * Animates from 0 toward `target` over `durationMs` when `enabled` is true;
 * otherwise mirrors `target` immediately.
 */
export function useAnimatedNumber(
  target: number,
  enabled: boolean,
  durationMs: number,
): number {
  const safeTarget = Math.max(0, target);
  const [value, setValue] = useState(() => (enabled ? 0 : safeTarget));

  useEffect(() => {
    if (!enabled) {
      setValue(safeTarget);
      return;
    }

    setValue(0);
    let rafId = 0;
    let start: number | null = null;

    const tick = (now: number) => {
      if (start === null) start = now;
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      setValue(Math.round(safeTarget * (1 - (1 - progress) ** 3)));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [safeTarget, enabled, durationMs]);

  return value;
}
