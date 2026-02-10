"use client";

import { CalendarContext, CalendarProviderProps } from "@workspace/ui";
import React, { useMemo, useState } from "react";

export function CalendarProvider({
  children,
  baseBackendApi,
}: CalendarProviderProps) {
  const [deletionIsOpen, setDeletionIsOpen] = useState(false);
  const [deletionEventId, setDeletionEventId] = useState<string | null>(null);
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false);
  const [selectedDateForAdd, setSelectedDateForAdd] = useState<string>("");

  const value = useMemo(
    () => ({
      deletionIsOpen,
      deletionEventId,
      setDeletionIsOpen,
      setDeletionEventId,
      baseBackendApi,
      isAddEventModalOpen,
      setIsAddEventModalOpen,
      selectedDateForAdd,
      setSelectedDateForAdd,
    }),
    [
      deletionIsOpen,
      deletionEventId,
      setDeletionIsOpen,
      setDeletionEventId,
      baseBackendApi,
      isAddEventModalOpen,
      setIsAddEventModalOpen,
      selectedDateForAdd,
      setSelectedDateForAdd,
    ],
  );

  return (
    <CalendarContext.Provider value={value}>
      {children}
    </CalendarContext.Provider>
  );
}
