"use client";

import { Button, Tooltip } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { RotateCcw } from "lucide-react";
import React, { useTheme } from "next-themes";

const FONT_SCALE_STORAGE_KEY = "font-scale";
const GRAYSCALE_STORAGE_KEY = "grayscale-enabled";
const THEME_STORAGE_KEY = "theme";

export function Reset() {
  const { setTheme } = useTheme();
  const { locale } = useI18n();
  const { reset: resetTooltip } = locale.web.header.tooltips;

  const handleReset = () => {
    if (typeof window === "undefined") return;

    // Remove items from localStorage
    localStorage.removeItem(FONT_SCALE_STORAGE_KEY);
    localStorage.removeItem(GRAYSCALE_STORAGE_KEY);

    // Remove theme from localStorage - next-themes stores it as "theme"
    // Also check for any prefixed versions
    const themeKeys = [THEME_STORAGE_KEY, "next-themes"];
    themeKeys.forEach((key) => {
      localStorage.removeItem(key);
    });

    // Reset theme to default (light) - matching the defaultTheme in ThemeProvider
    // Call setTheme to update the theme state and HTML class
    setTheme("light");

    // Also ensure the HTML element has the correct class
    // next-themes uses attribute="class", so it sets class="light" or class="dark"
    if (document.documentElement) {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    }

    // Dispatch custom event to notify other components to reset their state
    // The components will handle removing/updating their CSS styles
    window.dispatchEvent(new CustomEvent("accessibility-reset"));
  };

  return (
    <Tooltip content={resetTooltip}>
      <Button
        variant="light"
        size="sm"
        isIconOnly
        startContent={<RotateCcw className="size-4" />}
        onPress={handleReset}
      />
    </Tooltip>
  );
}
