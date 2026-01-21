"use client";

import { GovDetailsCard, GovMapCard } from "@/components";
import { GOVERNORATE } from "@workspace/constants";
import { WebRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { CityCode } from "@workspace/types";
import { Breadcrumb, BreadcrumbsComponent } from "@workspace/ui";
import { useParams } from "next/navigation";
import React from "react";

export function GovernorateDetails() {
  const { locale, lang } = useI18n();
  const { id } = useParams();

  const { breadcrumbs } = locale.common.global;

  const crumbs: Breadcrumb[] = [
    {
      title: breadcrumbs.home,
      route: WebRoutes.HOME_PAGE,
    },
    {
      title: breadcrumbs.governorates,
      route: "",
      isDisabled: true,
    },
    {
      title: `${breadcrumbs.governorate} ${GOVERNORATE[id as CityCode]?.[lang]}`,
      route: WebRoutes.GOV_PAGE,
    },
  ];

  return (
    <section className="lg:w-[83vw] w-full gap-4 min-h-80  px-13 lg:px-0 py-6 grid md:grid-cols-[380px_auto] grid-rows-[60px_auto] mx-auto max-w-7xl container items-start">
      <BreadcrumbsComponent crumbs={crumbs} className="w-full col-span-full" />

      <GovMapCard />
      <GovDetailsCard />
    </section>
  );
}
