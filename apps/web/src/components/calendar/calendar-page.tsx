"use client";

import { LandingHero } from "@/components";
import { BASE_BACKEND_API } from "@/constants/urls";
import { WebRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import {
  Breadcrumb,
  BreadcrumbsComponent,
  CalendarComponent,
  CalendarProvider,
} from "@workspace/ui";
import React from "react";

export function CalendarPage() {
  const { locale } = useI18n();

  const { breadcrumbs } = locale.common.global;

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

  return (
    <>
      <LandingHero />
      <section className="w-full max-w-7xl mx-auto flex flex-col gap-3 p-4 container">
        <BreadcrumbsComponent crumbs={crumbs} />

        <CalendarProvider baseBackendApi={BASE_BACKEND_API}>
          <CalendarComponent readOnly />
        </CalendarProvider>
      </section>
    </>
  );
}
