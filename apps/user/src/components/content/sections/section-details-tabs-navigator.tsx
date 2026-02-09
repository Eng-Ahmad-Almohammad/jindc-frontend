"use client";

import { Tab, Tabs } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter, useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { useParams, usePathname } from "next/navigation";
import React, { Key, useMemo } from "react";

export function SectionDetailsTabsNavigator() {
  const { locale } = useI18n();
  const { isSmallDevice } = useWindowSize();
  const { topicId, sectionId } = useParams();
  const pathname = usePathname();
  const { push } = useCustomRouter();

  const { tabs, folders } = locale.user.topics;

  const tabsConfig = useMemo(
    () => [
      {
        route: UserRoutes.SECTION_DETAILS_PAGE.replace(
          "TOPIC_ID",
          topicId as string,
        ).replace("SECTION_ID", sectionId as string),
        title: tabs?.kpis,
      },
      {
        route: UserRoutes.SECTION_TRENDING_KPIS_PAGE.replace(
          "TOPIC_ID",
          topicId as string,
        ).replace("SECTION_ID", sectionId as string),
        title: tabs?.trendingKpis,
      },
      {
        route: UserRoutes.SECTION_DASHBOARDS_PAGE.replace(
          "TOPIC_ID",
          topicId as string,
        ).replace("SECTION_ID", sectionId as string),
        title: locale.user.dashboards.hero.title,
      },
      {
        route: UserRoutes.SECTION_FOLDERS_PAGE.replace(
          "TOPIC_ID",
          topicId as string,
        ).replace("SECTION_ID", sectionId as string),
        title: folders,
      },
    ],
    [topicId, sectionId, tabs, folders, locale.user.dashboards.hero.title],
  );

  const selectedKey = useMemo(() => {
    const path = pathname.slice(3);

    const trendingPath = UserRoutes.SECTION_TRENDING_KPIS_PAGE.replace(
      "TOPIC_ID",
      topicId as string,
    ).replace("SECTION_ID", sectionId as string);
    const dashboardsPath = UserRoutes.SECTION_DASHBOARDS_PAGE.replace(
      "TOPIC_ID",
      topicId as string,
    ).replace("SECTION_ID", sectionId as string);
    const foldersPath = UserRoutes.SECTION_FOLDERS_PAGE.replace(
      "TOPIC_ID",
      topicId as string,
    ).replace("SECTION_ID", sectionId as string);
    const kpisPath = UserRoutes.SECTION_DETAILS_PAGE.replace(
      "TOPIC_ID",
      topicId as string,
    ).replace("SECTION_ID", sectionId as string);

    if (trendingPath === path) return trendingPath;
    if (dashboardsPath === path) return dashboardsPath;
    if (foldersPath === path) return foldersPath;
    return kpisPath;
  }, [pathname, topicId, sectionId]);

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
      {tabsConfig.map(({ route, title }) => (
        <Tab key={route} title={title} className="font-bold" />
      ))}
    </Tabs>
  );
}

