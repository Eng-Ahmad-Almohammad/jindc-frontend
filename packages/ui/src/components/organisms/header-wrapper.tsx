"use client";

import { HeaderWrapperProps, cn } from "@workspace/ui";
import { useTheme } from "next-themes";
import React from "react";

export function HeaderWrapper({
  children,
  className,
  classNames,
}: HeaderWrapperProps) {
  const { theme } = useTheme();

  const isDarkMode = theme === "dark";

  return (
    <header
      className={cn(
        "flex items-center justify-center w-full h-10 px-3 md:px-20",
        className,
        classNames?.base,
      )}
      style={{
        backgroundColor: isDarkMode ? "var(--color-black-2)" : "white",
      }}
    >
      <menu
        className={cn(
          "container flex items-center justify-between size-full",
          classNames?.innerWrapper,
        )}
      >
        {children}
      </menu>
    </header>
  );
}
