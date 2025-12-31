"use client";

import { GovDetailsCard, GovMapCard } from "@/components";
import { cityNameMapping } from "@/constants";
import { CityCode } from "@/types";
import { WebRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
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
      title: `${breadcrumbs.governorate} ${cityNameMapping[id as CityCode]?.[lang]}`,
      route: WebRoutes.GOV_PAGE,
    },
  ];

  return (
    <section className="w-full gap-4 min-h-72 py-6 grid md:grid-cols-[30%_auto] grid-rows-[60px_auto] container items-start">
      <BreadcrumbsComponent crumbs={crumbs} className="w-full col-span-full" />

      <GovMapCard />
      <GovDetailsCard />
    </section>
  );
}
