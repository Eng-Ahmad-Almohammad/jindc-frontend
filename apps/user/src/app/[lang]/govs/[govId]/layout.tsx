import { GovTabsNavigator } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { Divider } from "@heroui/react";
import { apiGet } from "@workspace/api";
import { BackendEndpoints, UserRoutes } from "@workspace/constants";
import { Lang, LangKey, getLocales, localize } from "@workspace/i18n";
import { Governorate, LayoutCustomProps } from "@workspace/types";
import { BreadcrumbsComponent, HeroCard } from "@workspace/ui";
import React from "react";

export default async function Layout({
  children,
  params,
}: LayoutCustomProps<{ govId: string }>) {
  const { govId, lang } = await params;

  const locale = getLocales(lang as Lang);

  const governorate = await apiGet<Governorate>({
    baseUrl: BASE_BACKEND_API,
    endpoint: BackendEndpoints.GET_GOVERNORATE_BY_ID,
    lang,
    endpointReplacements: {
      GOV_ID: govId,
    },
  });

  const { breadcrumbs } = locale.common.global;
  const { title: govsTitle } = locale.user.govs;

  const govName = localize({
    lang: lang as LangKey,
    key: "name",
    object: governorate?.data,
  });

  const refinedGovName =
    lang === "ar"
      ? `${breadcrumbs.governorate} ${govName}`
      : `${govName} ${breadcrumbs.governorate}`;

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
      title: refinedGovName,
    },
  ];

  return (
    <main className="container mx-auto flex flex-col gap-4 p-10">
      <HeroCard>
        <h1 className="text-xl font-bold text-brand-steel">{refinedGovName}</h1>
      </HeroCard>

      <BreadcrumbsComponent crumbs={crumbs} />
      <Divider />
      <GovTabsNavigator />

      {children}
    </main>
  );
}
