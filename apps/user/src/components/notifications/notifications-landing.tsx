"use client";

import { NotificationContent } from "@/components";
import { useGetNotifications } from "@/hooks";
import { Card, CardBody, Skeleton } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import {
  Breadcrumb,
  BreadcrumbsComponent,
  PaginationComponent,
} from "@workspace/ui";
import React, { useMemo, useState } from "react";

export function NotificationsLanding() {
  const { locale, lang } = useI18n();
  const [page, setPage] = useState(1);
  const pageSize = 25;

  const { data, isLoading, isFetching } = useGetNotifications({
    limit: pageSize,
    offset: (page - 1) * pageSize,
  });

  const notifications = useMemo(() => data?.data?.results ?? [], [data]);

  const count = data?.data?.count ?? notifications.length ?? 0;

  const { home } = locale.common.global.breadcrumbs;
  const { notificationsTitle, notificationsEmpty } = locale.user.header;

  const showLoading = isLoading || isFetching;

  const crumbs: Breadcrumb[] = [
    { route: UserRoutes.HOME_PAGE, title: home },
    { route: UserRoutes.NOTIFICATIONS_PAGE, title: notificationsTitle },
  ];

  if (showLoading && !notifications.length) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-16 w-full rounded-large" />
        <Skeleton className="h-16 w-full rounded-large" />
        <Skeleton className="h-16 w-full rounded-large" />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <BreadcrumbsComponent crumbs={crumbs} className="my-6" />

      {!notifications.length && !showLoading ? (
        <div className="text-sm text-foreground-500">{notificationsEmpty}</div>
      ) : (
        <>
          {notifications.map((notification) => {
            const isUnread = !notification.is_read;

            return (
              <Card
                key={notification.id}
                className={isUnread ? "bg-primary/10" : "opacity-80"}
              >
                <CardBody className="py-3">
                  <NotificationContent
                    notification={notification}
                    lang={lang}
                  />
                </CardBody>
              </Card>
            );
          })}

          <PaginationComponent
            totalRecords={count}
            page={page}
            pageSize={pageSize}
            setPage={setPage}
          />
        </>
      )}
    </div>
  );
}
