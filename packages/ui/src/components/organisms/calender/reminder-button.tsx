"use client";

import { Button } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Bell } from "lucide-react";
import React from "react";

type ReminderButtonProps = {
  label?: string;
  onPress?: () => void;
};

export function ReminderButton({ label, onPress }: ReminderButtonProps) {
  const { locale } = useI18n();
  const defaultLabel = locale.common.calender.actions.reminder;

  return (
    <Button
      radius="sm"
      variant="bordered"
      color="primary"
      className="px-3 py-2 text-sm"
      startContent={<Bell className="size-4" />}
      onPress={onPress}
    >
      {label ?? defaultLabel}
    </Button>
  );
}
