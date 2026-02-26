"use client";

import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Bell } from "lucide-react";
import React from "react";

export function Notifications() {
  const { locale } = useI18n();

  return (
    <Dropdown >
      <DropdownTrigger>
        <Button
          variant="light"
          size="md"
          isIconOnly
          aria-label="Notifications"
          className="w-10 h-10"
          endContent={<Bell className="size-5" />}
        />
      </DropdownTrigger>
      <DropdownMenu
        aria-label={locale.user.header.notificationsEmpty}
        disabledKeys={["empty"]}
        className="min-w-[240px] py-2"
      >
        <DropdownItem
          key="empty"
          isDisabled
          className="text-foreground-500 text-sm py-2"
        >
          {locale.user.header.notificationsEmpty}
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}

