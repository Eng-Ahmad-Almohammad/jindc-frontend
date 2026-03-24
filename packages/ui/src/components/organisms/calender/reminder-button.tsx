"use client";

import { Button, addToast } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import type { CalendarEvent, ReminderOffset } from "@workspace/types";
import { CalendarContext, ReminderModal } from "@workspace/ui";
import { Bell } from "lucide-react";
import React, { useCallback, useContext } from "react";

export function ReminderButton({
  label,
  onPress,
  isReminderOpen,
  setIsReminderOpen,
  event,
}: {
  label?: string;
  onPress?: () => void;
  isReminderOpen: boolean;
  setIsReminderOpen: (isOpen: boolean) => void;
  event: CalendarEvent;
}) {
  const { locale } = useI18n();
  const defaultLabel = locale.common.calender.actions.reminder;
  const toastLocale = locale.common.calender.toasts;

  const calendarContext = useContext(CalendarContext);
  const { createReminder } = calendarContext ?? {};

  const handleSave = useCallback(
    async ({ option }: { option: "day" | "week" }) => {
      if (!createReminder) {
        addToast({ title: toastLocale.error, color: "danger" });
        return;
      }

      const reminder_offset: ReminderOffset =
        option === "day" ? "one_day_before" : "one_week_before";

      const response = await createReminder.mutateAsync({
        calendar_event: String(event.id),
        reminder_offset,
      });

      addToast({
        title: response?.message ?? toastLocale.error,
        color: response?.success ? "success" : "danger",
      });
    },
    [createReminder, event.id, toastLocale.error],
  );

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
        onSave={({ option }) => handleSave({ option })}
      />
    </div>
  );
}
