"use client";

import { FlexmonsterViewer } from "@/components";
import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import React from "react";

export function FlexLanding() {
  const { locale } = useI18n();
  const { breadcrumbs } = locale.common.global;
  const crumbs = [
    { route: UserRoutes.HOME_PAGE, title: breadcrumbs.home },
    {
      route: UserRoutes.APPLICATIONS_PAGE,
      title: locale.user.applications.title,
    },
    {
      route: UserRoutes.FLEXMONSTER_PAGE,
      title: breadcrumbs.flexmonsterUserPreview,
    },
  ];
  return (
    <section className="w-full flex flex-col gap-4 items-center">
      <section className="flex flex-col gap-4 items-center lg:w-[83vw] pb-10 px-13 lg:px-0 mx-auto w-full max-w-7xl">
        <BreadcrumbsComponent crumbs={crumbs} />
        <FlexmonsterViewer />
      </section>
    </section>
  );
}
