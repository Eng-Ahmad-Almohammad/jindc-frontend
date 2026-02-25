"use client";

import { Tab, Tabs } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter, useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { useParams, usePathname } from "next/navigation";
import React, { Key, useMemo } from "react";

export function GovTabsNavigator() {
  const { locale } = useI18n();
  const { isSmallDevice } = useWindowSize();
  const { govId } = useParams();
  const pathname = usePathname();
  const { push } = useCustomRouter();

  const { sections } = locale.user.govs.details;

  const tabs = useMemo(() => {
    return [
      {
        route: UserRoutes.GOVERNORATE_DETAILED_KPIS_PAGE.replace(
          "GOV_ID",
          govId as string,
        ),
        title: sections.details,
      },
      {
        route: UserRoutes.GOVERNORATE_KPIS_PAGE.replace(
          "GOV_ID",
          govId as string,
        ),
        title: sections.kpis,
      },
      {
        route: UserRoutes.GOVERNORATE_TREND_CHARTS_PAGE.replace(
          "GOV_ID",
          govId as string,
        ),
        title: sections.trendCharts,
      },
      {
        route: UserRoutes.GOVERNORATE_POPULATION_CLOCK_PAGE.replace(
          "GOV_ID",
          govId as string,
        ),
        title: sections.populationClock,
      },
    ];
  }, [govId, sections]);

  const selectedKey = useMemo(
    () =>
      [...tabs.slice(1), tabs[0]].find(
        (tab) => tab?.route === pathname?.slice(3),
      )?.route,
    [tabs, pathname],
  );

  const handleSelectionChange = (key: Key) => {
    push({ href: key as string });
  };

  return (
    <Tabs
      color="primary"
      variant="underlined"
      className="my-3"
      isVertical={isSmallDevice}
      selectedKey={selectedKey}
      onSelectionChange={handleSelectionChange}
    >
      {tabs.map(({ route, title }) => (
        <Tab key={route} title={title} className="font-bold" />
      ))}
    </Tabs>
  );
}
