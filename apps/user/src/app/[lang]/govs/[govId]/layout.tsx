import { GovTabsNavigator } from "@/components";
import { Divider } from "@heroui/react";
import { GOVERNORATE, UserRoutes } from "@workspace/constants";
import { Lang, getLocales } from "@workspace/i18n";
import { CityCode, LayoutCustomProps } from "@workspace/types";
import { BreadcrumbsComponent, HeroCard } from "@workspace/ui";
import React from "react";

export default async function Layout({
  children,
  params,
}: LayoutCustomProps<{ govId: string }>) {
  const { govId, lang } = await params;

  const locale = getLocales(lang as Lang);

  const { breadcrumbs } = locale.common.global;
  const { title: govsTitle } = locale.user.govs;

  const governorate = GOVERNORATE[govId as CityCode]?.[lang as Lang] || "";
  const govName =
    lang === "ar"
      ? `${breadcrumbs.governorate} ${governorate}`
      : `${governorate} ${breadcrumbs.governorate}`;

  const crumbs = [
    {
      route: UserRoutes.HOME_PAGE,
      title: breadcrumbs.home,
    },
    {
      route: UserRoutes.GOVERNORATES_PAGE,
      title: govsTitle,
    },
    {
      route: UserRoutes.GOVERNORATE_DETAILS_PAGE.replace(
        "GOV_ID",
        govId as string,
      ),
      title: govName || "",
    },
  ];

  return (
    <main className="container mx-auto flex flex-col gap-4 p-10">
      <HeroCard>
        <h1 className="text-xl font-bold text-brand-steel">{govName}</h1>
      </HeroCard>

      <BreadcrumbsComponent crumbs={crumbs} />
      <Divider />
      <GovTabsNavigator />

      {children}
    </main>
  );
}
