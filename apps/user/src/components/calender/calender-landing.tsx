"use client";

import { isAuthorized } from "@/auth";
import { BASE_BACKEND_API } from "@/constants";
import { useCreateEvent, useDeleteEvent, useUpdateEvent } from "@/hooks";
import { useAuthStore } from "@/stores";
import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import {
  Breadcrumb,
  BreadcrumbsComponent,
  CalendarComponent,
  CalendarProvider,
  UnauthorizedAlert,
} from "@workspace/ui";
import React, { useMemo } from "react";

export function CalendarLanding() {
  const { locale } = useI18n();
  const { breadcrumbs } = locale.common.global;
  const { permissionsMatrix } = useAuthStore();

  const { mutateAsync: createEvent, isPending: isCreating } = useCreateEvent();
  const { mutateAsync: updateEvent, isPending: isUpdating } = useUpdateEvent();
  const { mutateAsync: deleteEvent, isPending: isDeleting } = useDeleteEvent();

  const crumbs: Breadcrumb[] = [
    {
      title: breadcrumbs?.home,
      route: UserRoutes.HOME_PAGE,
    },
    {
      title: breadcrumbs?.calendar,
      route: UserRoutes.CALENDAR_CONFIG_PAGE,
    },
  ];

  const { canEditCalendar } = useMemo(
    () => ({
      canEditCalendar: isAuthorized({
        permissions: ["calendar_events.calendarevent.write_calendarevent"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  return (
    <section className="w-full flex flex-col gap-4 p-4 container mx-auto">
      <BreadcrumbsComponent crumbs={crumbs} />

      {canEditCalendar ? (
        <CalendarProvider
          baseBackendApi={BASE_BACKEND_API}
          createEvent={{ isPending: isCreating, mutateAsync: createEvent }}
          updateEvent={{ isPending: isUpdating, mutateAsync: updateEvent }}
          deleteEvent={{ isPending: isDeleting, mutateAsync: deleteEvent }}
        >
          <CalendarComponent />
        </CalendarProvider>
      ) : (
        <UnauthorizedAlert />
      )}
    </section>
  );
}
