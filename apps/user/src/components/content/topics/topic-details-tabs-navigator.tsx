"use client";

import { Tab, Tabs } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter, useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { useParams, usePathname } from "next/navigation";
import React, { Key, useMemo } from "react";

export function TopicDetailsTabsNavigator() {
  const { locale } = useI18n();
  const { isSmallDevice } = useWindowSize();
  const { topicId } = useParams();
  const pathname = usePathname();
  const { push } = useCustomRouter();

  const { tabs: tabTitles, subTopics } = locale.user.topics;

  const tabs = useMemo(
    () => [
      {
        route: UserRoutes.TOPIC_KPIS_PAGE.replace(
          "TOPIC_ID",
          topicId as string,
        ),
        title: tabTitles?.kpis,
      },
      {
        route: UserRoutes.TOPIC_TRENDING_KPIS_PAGE.replace(
          "TOPIC_ID",
          topicId as string,
        ),
        title: tabTitles?.trendingKpis,
      },
      {
        route: UserRoutes.TOPIC_SECTIONS_PAGE.replace(
          "TOPIC_ID",
          topicId as string,
        ),
        title: subTopics,
      },
    ],
    [topicId, tabTitles, subTopics],
  );

  const selectedKey = useMemo(() => {
    const path = pathname.slice(3);

    const trendingKpisPath = UserRoutes.TOPIC_TRENDING_KPIS_PAGE.replace(
      "TOPIC_ID",
      topicId as string,
    );
    const sectionsPath = UserRoutes.TOPIC_SECTIONS_PAGE.replace(
      "TOPIC_ID",
      topicId as string,
    );
    const kpisPath = UserRoutes.TOPIC_KPIS_PAGE.replace(
      "TOPIC_ID",
      topicId as string,
    );

    if (trendingKpisPath === path) {
      return trendingKpisPath;
    } else if (sectionsPath === path) {
      return sectionsPath;
    } else return kpisPath;
  }, [pathname, topicId]);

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
