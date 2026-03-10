"use client";

import { Lang, localize } from "@workspace/i18n";
import type { NotificationItem } from "@workspace/types";
import React from "react";

export function NotificationContent({
  notification,
  lang,
}: {
  notification: NotificationItem;
  lang: string;
}) {
  const isUnread = !notification.is_read;

  return (
    <div className="flex gap-2">
      {isUnread && (
        <span className="mt-1 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
      )}
      <div className="flex flex-col gap-1">
        <span
          className={`${isUnread ? "font-semibold" : "font-medium"} text-start`}
        >
          {localize({ key: "title", lang: lang as Lang, object: notification })}
        </span>
        <span className="text-foreground-500 text-xs text-start">
          {localize({
            key: "message",
            lang: lang as Lang,
            object: notification,
          })}
        </span>
      </div>
    </div>
  );
}
