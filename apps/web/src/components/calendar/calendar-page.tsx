"use client";

import { LandingHero } from "@/components";
import { BASE_BACKEND_API } from "@/constants/urls";
import { useCreateReminder, useDeleteReminder } from "@/hooks/mutations";
import { WebRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import {
  Breadcrumb,
  BreadcrumbsComponent,
  CalendarComponent,
  CalendarProvider,
} from "@workspace/ui";
import { useSession } from "next-auth/react";
import React from "react";

export function CalendarPage() {
  const { locale } = useI18n();
  const { data: session } = useSession();
  const isLoggedIn = session?.user?.id ? true : false;
  const { breadcrumbs } = locale.common.global;
  const { mutateAsync: createReminder, isPending: isCreating } =
    useCreateReminder();
  const { mutateAsync: deleteReminder, isPending: isDeleting } =
    useDeleteReminder();

  const crumbs: Breadcrumb[] = [
    {
      title: breadcrumbs?.home,
      route: WebRoutes.HOME_PAGE,
    },
    {
      title: breadcrumbs?.calendar,
      route: WebRoutes.STATISTICAL_CALENDAR_PAGE,
    },
  ];

  const calendarFeedUrl = `${BASE_BACKEND_API}/api/v1/calendar/events/events/feed.ics/`;
  return (
    <>
      <LandingHero />
      <section className="w-full max-w-7xl mx-auto flex flex-col gap-3 p-4 container">
        <BreadcrumbsComponent crumbs={crumbs} />

        <CalendarProvider
          baseBackendApi={BASE_BACKEND_API}
          createReminder={{
            isPending: isCreating,
            mutateAsync: createReminder,
          }}
          deleteReminder={{
            isPending: isDeleting,
            mutateAsync: deleteReminder,
          }}
        >
          <CalendarComponent
            readOnly
            calendarFeedUrl={calendarFeedUrl}
            isLoggedIn={isLoggedIn}
          />
        </CalendarProvider>
      </section>
    </>
  );
}
