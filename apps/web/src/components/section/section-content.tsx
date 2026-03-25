"use client";

import {
  FolderAccordion,
  KpisCarousel,
  Overview,
  SectionDashboards,
  TopicHero,
  TrendChartsListings,
} from "@/components";
import { WebRoutes } from "@workspace/constants";
import { Lang, localize, useI18n } from "@workspace/i18n";
import { Folder, Section, Topic } from "@workspace/types";
import { BreadcrumbsComponent, WebTitle } from "@workspace/ui";
import { useParams } from "next/navigation";
import React from "react";

export function SectionContent({ data }: { data?: Section | null }) {
  const { lang, locale } = useI18n();
  const { sectionId, topicId } = useParams();

  const { home } = locale.common.global.breadcrumbs;
  const { trendingKpisTitle } = locale.web.section;

  const bannerTitle =
    localize({
      lang: lang as Lang,
      object: data,
      key: "name",
    }) ?? "";

  const bannerDescription = data?.children_hierarchy?.map((child) =>
    localize({
      lang: lang as Lang,
      object: child,
      key: "name",
    }),
  );

  const parentTopic =
    data?.parent && typeof data.parent === "object"
      ? (data.parent as Topic)
      : undefined;

  const parentId =
    typeof data?.parent === "string" ? data.parent : parentTopic?.id || "";

  const crumbs = [
    { route: WebRoutes.HOME_PAGE, title: home },
    {
      route: WebRoutes.TOPIC_PAGE?.replace("TOPIC_ID", parentId),
      title: parentTopic
        ? localize({
            lang: lang as Lang,
            object: parentTopic,
            key: "name",
          }) || ""
        : "",
    },
    {
      route: WebRoutes.SECTION_PAGE?.replace("SECTION_ID", data?.id as string),
      title:
        localize({
          lang: lang as Lang,
          object: data,
          key: "name",
        }) || "",
    },
  ];

  return (
    <div className="w-full">
      <TopicHero
        icon={data?.topic_metadata?.icon}
        title={bannerTitle}
        description={bannerDescription?.join(", ") ?? ""}
      />

      <section className="lg:w-[83vw] w-full max-w-7xl mx-auto gap-5 justify-between h-full  px-13 lg:px-0  flex flex-col">
        <BreadcrumbsComponent crumbs={crumbs} />

        <Overview
          description={
            localize({
              lang: lang as Lang,
              object: data,
              key: "description",
            }) ?? undefined
          }
        />

        <KpisCarousel place="section" />

        {(data?.id || sectionId) && (topicId || parentId) ? (
          <div className="flex w-full flex-col gap-2">
            <WebTitle title={trendingKpisTitle} />
            <TrendChartsListings
              resourceId={(data?.id as string) || (sectionId as string)}
              place="topic"
              placeId={(topicId as string) || parentId}
            />
          </div>
        ) : null}

        <SectionDashboards sectionId={(sectionId as string) || ""} />

        <FolderAccordion data={data?.children_hierarchy || ([] as Folder[])} />
      </section>
    </div>
  );
}
