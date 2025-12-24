"use client";

import { Button } from "@heroui/react";
import { AArrowDown, AArrowUp } from "lucide-react";
import React, { useEffect, useState } from "react";

const FONT_SCALE_STORAGE_KEY = "font-scale";
const BASE_FONT_SIZE = 16; // Base font size in pixels (1rem = 16px)

export function ResizeFont() {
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
      <Button
        variant="light"
        size="sm"
        isIconOnly
        startContent={<AArrowDown className="size-4" />}
        onPress={() => setFontScale((p) => Math.max(0.8, p - 0.1))}
      ></Button>
      <Button
        variant="light"
        size="sm"
        isIconOnly
        startContent={<AArrowUp className="size-4" />}
        onPress={() =>
          setFontScale((p) => (BASE_FONT_SIZE * (p + 0.1) > 20 ? p : p + 0.1))
        }
      ></Button>
    </div>
  );
}
