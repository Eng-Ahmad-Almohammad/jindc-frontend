"use client";

import { Button, Tooltip } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Eye } from "lucide-react";
import React, { useEffect, useState } from "react";

const GRAYSCALE_STORAGE_KEY = "grayscale-enabled";

export function GrayScale() {
  const { locale } = useI18n();
  const { grayscale: grayscaleTooltip } = locale.web.header.tooltips;

  const [isGrayscale, setIsGrayscale] = useState(() => {
    // Load from localStorage on initial render
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(GRAYSCALE_STORAGE_KEY);
      return saved === "true";
    }
    return false;
  });

  useEffect(() => {
    // Listen for reset event
    const handleReset = () => {
      setIsGrayscale(false);
    };

    window.addEventListener("accessibility-reset", handleReset);
    return () => {
      window.removeEventListener("accessibility-reset", handleReset);
    };
  }, []);

  useEffect(() => {
    // Save to localStorage whenever isGrayscale changes
    if (typeof window !== "undefined") {
      localStorage.setItem(GRAYSCALE_STORAGE_KEY, isGrayscale.toString());
    }

    // Apply grayscale filter to html element
    const style = document.createElement("style");
    style.id = "grayscale-style";
    style.textContent = `
      html {
        filter: ${isGrayscale ? "grayscale(100%)" : "none"} !important;
      }
    `;

    // Remove existing style if it exists
    const existingStyle = document.getElementById("grayscale-style");
    if (existingStyle) {
      existingStyle.remove();
    }

    document.head.appendChild(style);
  }, [isGrayscale]);

  return (
    <Tooltip content={grayscaleTooltip}>
      <Button
        variant={isGrayscale ? "solid" : "light"}
        size="sm"
        isIconOnly
        startContent={<Eye className="size-4" />}
        onPress={() => setIsGrayscale(!isGrayscale)}
      />
    </Tooltip>
  );
}
