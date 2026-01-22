"use client";

import { GOVERNORATE, UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { CityCode } from "@workspace/types";
import { BreadcrumbsComponent, HeroCard } from "@workspace/ui";
import { MapPin } from "lucide-react";
import React from "react";

import { RouterCardItem, RouterCards } from "../home/router-cards";

export function GovsPage() {
  const { locale, lang } = useI18n();

  const { governorates } = locale.common.global.content;
  const { title } = locale.user.govs;
  const { home } = locale.common.global.breadcrumbs;

  const crumbs = [
    {
      route: UserRoutes.HOME_PAGE,
      title: home,
    },
    {
      route: UserRoutes.GOVERNORATES_PAGE,
      title: governorates,
    },
  ];

  const items: RouterCardItem[] = Object.entries(GOVERNORATE).map(
    ([code, gov]) => ({
      key: code,
      route: UserRoutes.GOVERNORATE_DETAILS_PAGE.replace(
        "GOV_ID",
        code as CityCode,
      ),
      icon: MapPin,
      label: gov[lang],
    }),
  );

  return (
    <div className="flex flex-col gap-4 p-10">
      <HeroCard>
        <h1 className="text-xl font-bold text-brand-steel">{title}</h1>
      </HeroCard>

      <BreadcrumbsComponent crumbs={crumbs} />

      <RouterCards items={items} />
    </div>
  );
}
