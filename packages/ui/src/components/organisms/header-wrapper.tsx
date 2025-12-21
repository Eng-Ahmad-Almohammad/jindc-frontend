"use client";

import { cn } from "@workspace/ui";
import React, { ReactNode } from "react";

export function HeaderWrapper({
  children,
  className,
  classNames,
}: {
  children?: ReactNode;
  className?: string;
  classNames?: {
    base?: string;
    innerWrapper?: string;
  };
}) {
  return (
    <header
      className={cn(
        "flex items-center justify-center w-full h-22 px-3 bg-white dark:bg-black-1 md:px-20",
        className,
        classNames?.base,
      )}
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
