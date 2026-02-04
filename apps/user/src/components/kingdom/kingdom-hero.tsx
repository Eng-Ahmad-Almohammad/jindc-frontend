"use client";

import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent, HeroCard } from "@workspace/ui";
import React, { Fragment } from "react";

export function KingdomHero() {
  const { locale } = useI18n();

  const { breadcrumbs } = locale.common.global;
  const { title: kingdomTitle } = locale.user.kingdom;

  const crumbs = [
    {
      route: UserRoutes.HOME_PAGE,
      title: breadcrumbs.home,
    },
    {
      route: UserRoutes.KINGDOM_KPIS_PAGE,
      title: kingdomTitle,
    },
  ];

  return (
    <Fragment>
      <BreadcrumbsComponent crumbs={crumbs} />

      <HeroCard>
        <h1 className="text-xl font-bold text-brand-steel">{kingdomTitle}</h1>
      </HeroCard>
    </Fragment>
  );
}
