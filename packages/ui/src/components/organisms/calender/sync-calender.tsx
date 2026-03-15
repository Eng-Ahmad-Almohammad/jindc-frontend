"use client";

import { Button, useDisclosure } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { RefreshCw } from "lucide-react";
import React from "react";

import { SyncModal } from "./sync-modal";

type SyncButtonProps = {
  label?: string;
  /** Called when the sync button is pressed (e.g. for analytics). Modal opens on click regardless. */
  onPress?: () => void;
  /** Calendar feed URL (e.g. webcal://...) shown in the sync modal. If not provided, a placeholder is used. */
  calendarFeedUrl?: string;
};

const PLACEHOLDER_FEED_URL = "webcal://calendar.example.com/feeds/user.ics";

export function SyncCalender({
  label,
  onPress,
  calendarFeedUrl = PLACEHOLDER_FEED_URL,
}: SyncButtonProps) {
  const { locale } = useI18n();
  const defaultLabel = locale.common.calender.actions.sync;
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const handlePress = () => {
    onPress?.();
    onOpen();
  };

  return (
    <>
      <Button
        radius="sm"
        variant="bordered"
        color="primary"
        className="px-3 py-2 text-sm"
        startContent={<RefreshCw className="size-4" />}
        onPress={handlePress}
      >
        {label ?? defaultLabel}
      </Button>
      <SyncModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        calendarFeedUrl={calendarFeedUrl}
      />
    </>
  );
}
