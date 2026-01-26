import { KingdomTabsNavigator } from "@/components";
import { Divider } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { Lang, getLocales } from "@workspace/i18n";
import { LayoutCustomProps } from "@workspace/types";
import { BreadcrumbsComponent, HeroCard } from "@workspace/ui";
import React from "react";

export default async function Layout({ children, params }: LayoutCustomProps) {
  const { lang } = await params;

  const locale = getLocales(lang as Lang);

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
    <main className="container mx-auto flex flex-col gap-4 p-10">
      <HeroCard>
        <h1 className="text-xl font-bold text-brand-steel">{kingdomTitle}</h1>
      </HeroCard>

      <BreadcrumbsComponent crumbs={crumbs} />
      <Divider />
      <KingdomTabsNavigator />

      {children}
    </main>
  );
}
