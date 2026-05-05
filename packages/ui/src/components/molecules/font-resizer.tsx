"use client";

import { Button, Tooltip } from "@heroui/react";
import { LayoutDomId } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { AArrowDown, AArrowUp } from "lucide-react";
import React, { useEffect, useState } from "react";

const FONT_SCALE_STORAGE_KEY = "font-scale";
const BASE_FONT_SIZE = 16; // Base font size in pixels (1rem = 16px)
const FONT_SCALE_BASELINE_EPSILON = 0.001;
const FONT_SCALE_STEP = 0.1;
const FONT_SCALE_MIN = 0.8;
const MAX_ROOT_FONT_PX = 20;

/** px-based layout so controls do not shift when html font-size changes (avoids mis-taps). */
const ZOOM_BTN_PX = 36;
const ZOOM_ICON_PX = 18;
const ZOOM_GAP_PX = 8;

/** Renders current text scale as a multiplier label (e.g. x1, x1.2). */
function formatFontScaleMultiplier(scale: number): string {
  const s = Math.round(scale * 100) / 100;
  if (Number.isInteger(s)) return `x${s}`;
  return `x${s.toFixed(1)}`;
}

function isFontScaleBaseline(scale: number): boolean {
  return Math.abs(scale - 1) < FONT_SCALE_BASELINE_EPSILON;
}

function ScaleMultiplierBadge({ label }: { label: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute -top-1 inset-e-0 z-10 flex h-[15px] min-w-[22px] items-center justify-center rounded-full bg-primary px-[4px] text-[9px] font-bold leading-none text-primary-foreground shadow-sm tabular-nums"
    >
      {label}
    </span>
  );
}

export function FontResizer() {
  const { locale } = useI18n();
  const { fontSmaller, fontLarger } = locale.web.header.tooltips;

  const [fontScale, setFontScale] = useState(() => {
    // Load from localStorage on initial render
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(FONT_SCALE_STORAGE_KEY);
      return saved ? parseFloat(saved) : 1;
    }
    return 1;
  });

  useEffect(() => {
    // Listen for reset event
    const handleReset = () => {
      setFontScale(1);
    };

    window.addEventListener("accessibility-reset", handleReset);
    return () => {
      window.removeEventListener("accessibility-reset", handleReset);
    };
  }, []);

  useEffect(() => {
    // Save to localStorage whenever fontScale changes
    if (typeof window !== "undefined") {
      localStorage.setItem(FONT_SCALE_STORAGE_KEY, fontScale.toString());
    }

    // Zoom page content only (see LayoutDomId.FONT_SCALABLE_ROOT); header stays at 1×.
    const style = document.createElement("style");
    style.id = "font-scale-style";
    style.textContent = `
      #${LayoutDomId.FONT_SCALABLE_ROOT} {
        zoom: ${fontScale};
      }
    `;

    // Remove existing style if it exists
    const existingStyle = document.getElementById("font-scale-style");
    if (existingStyle) {
      existingStyle.remove();
    }

    document.head.appendChild(style);
  }, [fontScale]);

  const scaleLabel = formatFontScaleMultiplier(fontScale);
  const baseline = isFontScaleBaseline(fontScale);
  const showZoomOutIndicator = !baseline && fontScale < 1;
  const showZoomInIndicator = !baseline && fontScale > 1;

  return (
    <div
      className="flex shrink-0 touch-manipulation items-center"
      style={{ gap: ZOOM_GAP_PX }}
    >
      {!baseline && (
        <span className="sr-only" aria-live="polite">
          {scaleLabel}
        </span>
      )}

      <div
        className="relative shrink-0 overflow-visible"
        style={{ width: ZOOM_BTN_PX, height: ZOOM_BTN_PX }}
      >
        {showZoomOutIndicator && <ScaleMultiplierBadge label={scaleLabel} />}

        <Tooltip content={fontSmaller}>
          <Button
            variant="light"
            size="sm"
            isIconOnly
            className="px-0"
            style={{
              width: ZOOM_BTN_PX,
              height: ZOOM_BTN_PX,
              minWidth: ZOOM_BTN_PX,
              minHeight: ZOOM_BTN_PX,
              maxWidth: ZOOM_BTN_PX,
              maxHeight: ZOOM_BTN_PX,
            }}
            onPress={() =>
              setFontScale((p) => Math.max(FONT_SCALE_MIN, p - FONT_SCALE_STEP))
            }
          >
            <AArrowDown
              size={ZOOM_ICON_PX}
              aria-hidden
              className="pointer-events-none shrink-0"
            />
          </Button>
        </Tooltip>
      </div>

      <div
        className="relative shrink-0 overflow-visible"
        style={{ width: ZOOM_BTN_PX, height: ZOOM_BTN_PX }}
      >
        {showZoomInIndicator && <ScaleMultiplierBadge label={scaleLabel} />}
        <Tooltip content={fontLarger}>
          <Button
            variant="light"
            size="sm"
            isIconOnly
            className="px-0"
            style={{
              width: ZOOM_BTN_PX,
              height: ZOOM_BTN_PX,
              minWidth: ZOOM_BTN_PX,
              minHeight: ZOOM_BTN_PX,
              maxWidth: ZOOM_BTN_PX,
              maxHeight: ZOOM_BTN_PX,
            }}
            onPress={() =>
              setFontScale((p) =>
                BASE_FONT_SIZE * (p + FONT_SCALE_STEP) > MAX_ROOT_FONT_PX
                  ? p
                  : p + FONT_SCALE_STEP,
              )
            }
          >
            <AArrowUp
              size={ZOOM_ICON_PX}
              aria-hidden
              className="pointer-events-none shrink-0"
            />
          </Button>
        </Tooltip>
      </div>
    </div>
  );
}
