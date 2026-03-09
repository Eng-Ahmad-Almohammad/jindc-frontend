"use client";

import { LandingHero } from "@/components";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import { useSession } from "next-auth/react";
import React, { useEffect } from "react";

export default function StatisticalDataRequestPage() {
  const { locale } = useI18n();
  const { breadcrumbs } = locale.web.applications;
  const { status } = useSession();
  const { push } = useCustomRouter();

  useEffect(() => {
    if (status === "unauthenticated" || status !== "loading") {
      push({ href: WebRoutes.LOGIN_PAGE });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  if (status === "loading" || status === "unauthenticated") {
    return null;
  }

  const crumbs = [
    { title: breadcrumbs.home, route: WebRoutes.HOME_PAGE },
    {
      title: breadcrumbs.statisticalDataRequest,
      route: WebRoutes.STATISTICAL_DATA_REQUEST_PAGE,
    },
  ];

  return (
    <section className="w-full flex flex-col gap-4 items-center">
      <LandingHero />
      <BreadcrumbsComponent crumbs={crumbs} className="my-6" />
    </section>
  );
}
