"use client";

import { Button, Tooltip } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { AArrowDown, AArrowUp } from "lucide-react";
import React, { useEffect, useState } from "react";

const FONT_SCALE_STORAGE_KEY = "font-scale";
const BASE_FONT_SIZE = 16; // Base font size in pixels (1rem = 16px)

export function ResizeFont() {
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

    // Apply font scale using font-size (only affects text, not layout)
    const style = document.createElement("style");
    style.id = "font-scale-style";
    style.textContent = `
      html {
        font-size: ${BASE_FONT_SIZE * fontScale}px !important;
      }
    `;

    // Remove existing style if it exists
    const existingStyle = document.getElementById("font-scale-style");
    if (existingStyle) {
      existingStyle.remove();
    }

    document.head.appendChild(style);
  }, [fontScale]);

  return (
    <div className="flex items-center">
      <Tooltip content={fontSmaller}>
        <Button
          variant="light"
          size="sm"
          isIconOnly
          startContent={<AArrowDown className="size-4" />}
          onPress={() => setFontScale((p) => Math.max(0.8, p - 0.1))}
        />
      </Tooltip>
      <Tooltip content={fontLarger}>
        <Button
          variant="light"
          size="sm"
          isIconOnly
          startContent={<AArrowUp className="size-4" />}
          onPress={() =>
            setFontScale((p) => (BASE_FONT_SIZE * (p + 0.1) > 20 ? p : p + 0.1))
          }
        />
      </Tooltip>
    </div>
  );
}
