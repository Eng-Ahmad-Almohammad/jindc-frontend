"use client";

import { RouterCardItem, RouterCards } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { useGetGovernorates } from "@/hooks";
import { Spinner } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent, HeroCard } from "@workspace/ui";
import { MapPin } from "lucide-react";
import React, { useMemo } from "react";

export function GovsPage() {
  const { locale, lang } = useI18n();

  const { data: governoratesData, isPending } = useGetGovernorates({
    BASE_BACKEND_API,
  });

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

  const items: RouterCardItem[] = useMemo(() => {
    if (!governoratesData?.data) {
      return [];
    }

    return governoratesData.data
      .filter((gov) => gov?.id)
      .map((gov) => ({
        key: gov.id!,
        route: UserRoutes.GOVERNORATE_DETAILED_KPIS_PAGE.replace(
          "GOV_ID",
          gov.id!,
        ),
        icon: MapPin,
        label:
          localize({
            object: gov,
            lang,
            key: "name",
          }) || "",
      }));
  }, [governoratesData, lang]);

  return (
    <div className="flex flex-col gap-4 p-10">
      <HeroCard>
        <h1 className="text-xl font-bold text-brand-steel">{title}</h1>
      </HeroCard>

      <BreadcrumbsComponent crumbs={crumbs} />

      {isPending ? (
        <Spinner className="mx-auto my-20" color="primary" size="lg" />
      ) : (
        <RouterCards items={items} />
      )}
    </div>
  );
}
