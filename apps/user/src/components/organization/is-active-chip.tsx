"use client";

import { Chip } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import React from "react";

type IsActiveChipProps = {
  isActive: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
};

/**
 * Shared chip component that displays active/inactive status with localized labels.
 */
export function IsActiveChip({
  isActive,
  size = "sm",
  className,
}: IsActiveChipProps) {
  const { locale } = useI18n();
  const { active, inactive } =
    locale.user.usersSettings.rolesSettings.roleCard;

  return (
    <Chip
      variant="flat"
      color={isActive ? "success" : "default"}
      size={size}
      className={cn(className)}
    >
      {isActive ? active : inactive}
    </Chip>
  );
}
