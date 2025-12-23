"use client";

import { Card, CardFooter, CardHeader, CardProps } from "@heroui/react";
import { HeroCardProps, cn } from "@workspace/ui";
import React from "react";

export function HeroCard({
  children,
  endContent,
  className,
  ...props
}: HeroCardProps & CardProps) {
  return (
    <Card shadow="sm" className={cn("flex flex-col", className)} {...props}>
      <CardHeader className="flex flex-col gap-2 items-start justify-between">
        {children}
      </CardHeader>

      <CardFooter>{endContent}</CardFooter>
    </Card>
  );
}
