"use client";

import { addToast } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import type { CreateReminderPayload, ReminderOffset } from "@workspace/types";
import { ReminderModal, useCalendarContext } from "@workspace/ui";
import React, { useCallback } from "react";

export function CreateReminderComponent({
  isOpen,
  onOpenChange,
  eventId,
}: {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  eventId: string | number;
}) {
  const { locale } = useI18n();
  const { createReminder } = useCalendarContext();

  const toastLocale = locale.common.calender.toasts;

  const handleSave = useCallback(
    async ({ option }: { option: "day" | "week" }) => {
      if (!createReminder) {
        addToast({ title: toastLocale.error, color: "danger" });
        return;
      }

      const reminder_offset: ReminderOffset =
        option === "day" ? "one_day_before" : "one_week_before";

      const payload: CreateReminderPayload = {
        calendar_event: String(eventId),
        reminder_offset,
      };

      console.log(
        "[CreateReminderComponent] create reminder payload:",
        payload,
      );

      const response = await createReminder.mutateAsync(payload);

      addToast({
        title: response?.message ?? toastLocale.error,
        color: response?.success ? "success" : "danger",
      });
    },
    [createReminder, eventId, toastLocale.error],
  );

  return (
    <ReminderModal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      eventId={eventId}
      onSave={({ option }) => handleSave({ option })}
    />
  );
}
