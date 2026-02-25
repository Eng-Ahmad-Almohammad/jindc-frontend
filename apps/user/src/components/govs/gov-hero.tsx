"use client";

import { UserRoutes } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import { Governorate } from "@workspace/types";
import { BreadcrumbsComponent, HeroCard } from "@workspace/ui";
import { useParams } from "next/navigation";
import React, { useMemo } from "react";

export function GovHero({ governorate }: { governorate?: Governorate | null }) {
  const { locale, lang } = useI18n();
  const { govId } = useParams();

  const { breadcrumbs } = locale.common.global;

  const { refinedGovName } = useMemo(() => {
    const govName = localize({
      lang,
      key: "name",
      object: governorate,
    });

    const refinedGovName =
      lang === "ar"
        ? `${breadcrumbs.governorate} ${govName}`
        : `${govName} ${breadcrumbs.governorate}`;

    return {
      refinedGovName,
    };
  }, [governorate, lang, breadcrumbs]);

  const crumbs = [
    {
      route: UserRoutes.HOME_PAGE,
      title: breadcrumbs.home,
    },
    {
      route: UserRoutes.GOVERNORATES_PAGE,
      title: locale.user.govs.title,
    },
    {
      route: UserRoutes.GOVERNORATE_DETAILED_KPIS_PAGE.replace(
        "GOV_ID",
        govId as string,
      ),
      title: refinedGovName,
    },
  ];

  return (
    <div>
      <HeroCard>
        <h1 className="text-xl font-bold text-brand-steel">{refinedGovName}</h1>
      </HeroCard>

      <BreadcrumbsComponent crumbs={crumbs} />
    </div>
  );
}
