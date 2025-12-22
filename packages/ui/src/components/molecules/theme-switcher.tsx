"use client";

import { Button } from "@heroui/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import React from "react";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="light"
      startContent={
        theme === "light" ? (
          <Moon className="size-4" />
        ) : (
          <Sun className="size-4" />
        )
      }
      size="sm"
      isIconOnly
      onPress={() => setTheme(theme === "light" ? "dark" : "light")}
    />
  );
}
