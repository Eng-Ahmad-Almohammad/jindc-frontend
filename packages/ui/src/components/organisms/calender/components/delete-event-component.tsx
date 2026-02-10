"use client";

import { addToast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import {
  ConfirmationModal,
  useCalendarContext,
  useDeleteEvent,
} from "@workspace/ui";
import React from "react";

export function DeleteEventComponent() {
  const { locale } = useI18n();
  const {
    deletionIsOpen,
    deletionEventId,
    baseBackendApi,
    setDeletionIsOpen,
    setDeletionEventId,
  } = useCalendarContext();
  const queryClient = useQueryClient();

  const { mutateAsync: handleDelete, isPending: isDeleting } = useDeleteEvent({
    BASE_BACKEND_API: baseBackendApi,
  });

  const { setAllEvents, setEventsList, setSelectedEvent } =
    useCalendarContext();
  const { deleteConfirm } = locale.common.calender;

  const handleDeleteEvent = async () => {
    const response = await handleDelete({
      id: deletionEventId || "",
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setTimeout(async () => {
        await queryClient.invalidateQueries({ queryKey: ["GetEvents"] });
      }, 500);

      setDeletionIsOpen(false);
      setDeletionEventId(null);

      setAllEvents((prev) => prev.filter((e) => e.id !== deletionEventId));
      setEventsList((prev) => prev.filter((e) => e.id !== deletionEventId));
      setSelectedEvent((prev) => (prev?.id === deletionEventId ? null : prev));
    }
  };

  return (
    <ConfirmationModal
      title={deleteConfirm}
      content={deleteConfirm}
      isOpen={deletionIsOpen}
      onOpenChange={setDeletionIsOpen}
      confirmBtn={{
        onPress: handleDeleteEvent,
        isLoading: isDeleting,
      }}
      declineBtn={{
        onPress: () => {
          setDeletionIsOpen(false);
          setDeletionEventId(null);
        },
      }}
    />
  );
}
