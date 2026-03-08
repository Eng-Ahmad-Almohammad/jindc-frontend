"use client";

import { NotificationContent, NotificationCount } from "@/components";
import {
  useGetNotifications,
  useGetUnreadNotificationsCount,
  useMarkNotificationsRead,
} from "@/hooks";
import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Skeleton,
} from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import type { CustomResponse } from "@workspace/api";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import type {
  NotificationsListResponse,
  UnreadNotificationsCountResponse,
} from "@workspace/types";
import React, { useCallback, useMemo, useState } from "react";

export function Notifications() {
  const { locale, lang } = useI18n();
  const { push } = useCustomRouter();
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { mutateAsync: markRead } = useMarkNotificationsRead();

  const { data, isLoading, isFetching } = useGetNotifications({
    enabled: isOpen,
  });

  const notifications = useMemo(() => data?.data?.results ?? [], [data]);
  const showLoading = isLoading || isFetching;

  const { data: unreadCountData } = useGetUnreadNotificationsCount({
    refetchInterval: 5000,
  });
  const { notificationsEmpty } = locale.user.header;
  const unreadCount = unreadCountData?.data?.count ?? 0;

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (open) {
        queryClient.invalidateQueries({ queryKey: ["GetNotifications"] });
      } else {
        markRead({ mark_all: true }).then(() => {
          queryClient.invalidateQueries({ queryKey: ["GetNotifications"] });
          queryClient.setQueryData<
            CustomResponse<UnreadNotificationsCountResponse>
          >(["GetUnreadNotificationsCount"], (old) => {
            if (old) {
              const prevData = old.data ?? { count: 0 };
              return {
                ...old,
                data: { ...prevData, count: 0 },
              };
            }

            return {
              success: true,
              data: { count: 0 },
            };
          });
          const readAt = new Date().toISOString();
          queryClient.setQueriesData<CustomResponse<NotificationsListResponse>>(
            { queryKey: ["GetNotifications"] },
            (old) => {
              if (!old?.data?.results?.length) return old;
              return {
                ...old,
                data: {
                  ...old.data,
                  results: old.data.results.map((item) => ({
                    ...item,
                    is_read: true,
                    read_at: readAt,
                  })),
                },
              };
            },
          );
        });
      }
      setIsOpen(open);
    },
    [markRead, queryClient],
  );

  const content = useMemo(() => {
    if (showLoading) {
      return (
        <DropdownItem key="loading" isDisabled className="  py-2">
          <Skeleton className="w-full h-10 my-2 rounded-lg" />
          <Skeleton className="w-full h-10 my-2 rounded-lg" />
          <Skeleton className="w-full h-10 my-2 rounded-lg" />
        </DropdownItem>
      );
    }

    if (!notifications.length) {
      return (
        <DropdownItem
          key="empty"
          isDisabled
          className="text-foreground-500 text-sm py-2"
        >
          {notificationsEmpty}
        </DropdownItem>
      );
    }

    const items = notifications.map((notification) => (
      <DropdownItem
        key={notification.id}
        className={`text-sm py-2 whitespace-normal max-w-xs ${
          !notification.is_read ? "bg-primary/10" : "opacity-70"
        }`}
      >
        <NotificationContent notification={notification} lang={lang} />
      </DropdownItem>
    ));

    const showMore =
      notifications.length > 10 ||
      (data?.data?.next && notifications.length > 0);

    if (!showMore) {
      return items;
    }

    return [
      ...items,
      <DropdownItem
        key="show-more"
        className="mt-1 border-t border-default-200 text-center text-xs font-semibold text-primary"
        onPress={() => push({ href: UserRoutes.NOTIFICATIONS_PAGE })}
      >
        {locale.user.header.notificationsShowMore}
      </DropdownItem>,
    ];
  }, [
    showLoading,
    notifications,
    notificationsEmpty,
    lang,
    data?.data?.next,
    locale.user.header.notificationsShowMore,
    push,
  ]);

  return (
    <Dropdown isOpen={isOpen} onOpenChange={handleOpenChange}>
      <DropdownTrigger>
        <Button
          variant="light"
          size="md"
          isIconOnly
          aria-label="Notifications"
          className="w-10 h-10"
          endContent={<NotificationCount count={unreadCount} />}
        />
      </DropdownTrigger>
      <DropdownMenu
        aria-label={locale.user.header.notificationsEmpty}
        className="min-w-[240px] py-2"
      >
        {content}
      </DropdownMenu>
    </Dropdown>
  );
}
