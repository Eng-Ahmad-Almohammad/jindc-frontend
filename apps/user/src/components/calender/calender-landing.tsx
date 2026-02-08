"use client";

import { BASE_BACKEND_API } from "@/constants";
import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import {
  Breadcrumb,
  BreadcrumbsComponent,
  CalendarComponent,
} from "@workspace/ui";
import React from "react";

export function CalendarLanding() {
  const { locale } = useI18n();
  const { breadcrumbs } = locale.common.global;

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

  return (
    <section className="w-full flex flex-col gap-4 p-4 container mx-auto">
      <BreadcrumbsComponent crumbs={crumbs} />

      <CalendarComponent baseBackendApi={BASE_BACKEND_API} />
    </section>
  );
}
