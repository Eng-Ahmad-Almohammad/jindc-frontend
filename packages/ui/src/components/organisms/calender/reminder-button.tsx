"use client";

import { Button } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { CalendarEvent } from "@workspace/types";
import { Bell } from "lucide-react";
import React from "react";

import { ReminderModal } from "./reminder-modal";

type ReminderButtonProps = {
  label?: string;
  onPress?: () => void;
  isReminderOpen: boolean;
  setIsReminderOpen: (isOpen: boolean) => void;
  event: CalendarEvent;
};

export function ReminderButton({
  label,
  onPress,
  isReminderOpen,
  setIsReminderOpen,
  event,
}: ReminderButtonProps) {
  const { locale } = useI18n();
  const defaultLabel = locale.common.calender.actions.reminder;

  return (
    <div className="flex items-center gap-2">
      <Button
        radius="sm"
        variant="bordered"
        color="primary"
        className="px-10 py-2 mx-auto text-sm "
        startContent={<Bell className="size-4" />}
        onPress={onPress}
      >
        {label ?? defaultLabel}
      </Button>
      <ReminderModal
        isOpen={isReminderOpen}
        onOpenChange={setIsReminderOpen}
        eventId={event.id}
      />
    </div>
  );
}
