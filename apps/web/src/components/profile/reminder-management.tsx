"use client";

import { ReminderTable } from "@/components";
import { useDeleteReminder, useGetMyReminders } from "@/hooks";
import { addToast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ConfirmationModal } from "@workspace/ui";
import { Bell } from "lucide-react";
import React, { useCallback, useMemo, useState } from "react";

export function ReminderManagement() {
  const { locale } = useI18n();
  const { reminders } = locale.web.profile;
  const queryClient = useQueryClient();
  const { data, isLoading } = useGetMyReminders({
    limit: paginationLimit.followings,
    offset: 0,
  });
  const { mutateAsync: deleteReminder, isPending: isDeleting } = useDeleteReminder();
  const [selectedReminderId, setSelectedReminderId] = useState<string | null>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const remindersList = useMemo(() => data?.data?.results ?? [], [data?.data]);

  const handleDeleteRequest = useCallback((id: string) => {
    if (!id) return;
    setSelectedReminderId(id);
    setIsConfirmOpen(true);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (!selectedReminderId) return;
    const response = await deleteReminder({ id: selectedReminderId });
    if (response?.success) {
      addToast({
        title: reminders.deleteSuccess,
        color: "success",
      });
      await queryClient.invalidateQueries({ queryKey: ["GetMyReminders"] });
      setIsConfirmOpen(false);
      setSelectedReminderId(null);
      return;
    }
    addToast({
      title: response?.message ?? reminders.deleteError,
      color: "danger",
    });
  }, [
    deleteReminder,
    queryClient,
    reminders.deleteError,
    reminders.deleteSuccess,
    selectedReminderId,
  ]);

  return (
    <div className="flex w-full flex-col gap-6 rounded-large bg-white p-6 shadow-sm">
      <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Bell size={20} />
        <span>{reminders.title}</span>
      </h2>

      <ReminderTable
        reminders={remindersList}
        isLoading={isLoading}
        onDeleteRequest={handleDeleteRequest}
        strings={{
          eventName: reminders.eventName,
          reminderTime: reminders.reminderTime,
          createdAt: reminders.createdAt,
          actions: reminders.actions,
          emptyState: reminders.emptyState,
        }}
      />

      <ConfirmationModal
        isOpen={isConfirmOpen}
        onOpenChange={setIsConfirmOpen}
        title={reminders.deleteConfirmTitle}
        content={reminders.deleteConfirmMessage}
        confirmBtn={{
          text: reminders.deleteButton,
          onPress: handleConfirmDelete,
          isLoading: isDeleting,
          isDisabled: isDeleting,
        }}
        declineBtn={{
          onPress: () => {
            setIsConfirmOpen(false);
            setSelectedReminderId(null);
          },
        }}
      />
    </div>
  );
}
