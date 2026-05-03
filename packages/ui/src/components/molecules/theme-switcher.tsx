"use client";

import { Button, Tooltip } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import React from "react";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const { locale } = useI18n();
  const { lightMode, darkMode } = locale.web.header.tooltips;

  const isLight = theme === "light";
  const tooltipContent = isLight ? darkMode : lightMode;

  return (
    <Tooltip content={tooltipContent}>
      <Button
        variant="light"
        startContent={
          isLight ? <Moon className="size-4" /> : <Sun className="size-4" />
        }
        size="sm"
        isIconOnly
        onPress={() => setTheme(isLight ? "dark" : "light")}
      />
    </Tooltip>
  );
}
