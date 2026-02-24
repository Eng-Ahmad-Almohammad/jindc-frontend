"use client";

import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Breadcrumb, BreadcrumbsComponent } from "@workspace/ui";
import { useParams } from "next/navigation";
import React, { useMemo } from "react";

export function ContentsHero() {
  const { locale } = useI18n();
  const { topicId, sectionId, folderId } = useParams();

  const { home } = locale.common.global.breadcrumbs;
  const { mainTopics, mainTopic, subTopic, folder } = locale.user.topics;

  const crumbs = useMemo((): Breadcrumb[] => {
    const items: Breadcrumb[] = [
      { route: UserRoutes.HOME_PAGE, title: home },
      { route: UserRoutes.TOPICS_PAGE, title: mainTopics },
    ];

    if (topicId && typeof topicId === "string") {
      items.push({
        route: UserRoutes.TOPIC_SECTIONS_PAGE.replace("TOPIC_ID", topicId),
        title: mainTopic,
      });
    }

    if (
      sectionId &&
      typeof sectionId === "string" &&
      topicId &&
      typeof topicId === "string"
    ) {
      items.push({
        route: UserRoutes.SECTION_FOLDERS_PAGE.replace(
          "TOPIC_ID",
          topicId,
        )?.replace("SECTION_ID", sectionId),
        title: subTopic,
      });
    }

    if (
      folderId &&
      typeof folderId === "string" &&
      sectionId &&
      typeof sectionId === "string" &&
      topicId &&
      typeof topicId === "string"
    ) {
      items.push({
        route: UserRoutes.FOLDER_DETAILS_PAGE.replace("TOPIC_ID", topicId)
          .replace("SECTION_ID", sectionId)
          .replace("FOLDER_ID", folderId),
        title: folder,
      });
    }

    return items;
  }, [
    home,
    mainTopics,
    mainTopic,
    subTopic,
    folder,
    topicId,
    sectionId,
    folderId,
  ]);

  return <BreadcrumbsComponent crumbs={crumbs} />;
}
