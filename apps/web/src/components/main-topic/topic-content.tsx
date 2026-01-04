"use client";

import {
  MainIndicators,
  Overview,
  SubTopicsSlider,
  TopicHeader,
} from "@/components";
import { WebRoutes } from "@workspace/constants";
import { Lang, getLocales, localize, useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";
import { Breadcrumb, BreadcrumbsComponent } from "@workspace/ui";
import React from "react";

export function LandingTopic({ topic }: { topic?: Topic | null }) {
  const { lang } = useI18n();
  const locale = getLocales(lang as Lang);
  const { home } = locale.common.global.breadcrumbs;

  const bannerTitle =
    localize({
      lang: lang as Lang,
      object: topic,
      key: "name",
    }) ?? "";

  const bannerDescription = topic?.children_hierarchy
    ?.map((child) =>
      localize({
        lang: lang as Lang,
        object: child,
        key: "name",
      }),
    )
    .join(", ");

  const crumbs: Breadcrumb[] = [
    {
      title: home,
      route: WebRoutes.HOME_PAGE,
    },
    {
      title: bannerTitle,
      route: WebRoutes.TOPIC_PAGE?.replace("TOPIC_ID", topic?.id || ""),
    },
  ];

  return (
    <div className="w-full">
      <TopicHeader
        icon={topic?.topic_metadata?.icon}
        title={bannerTitle}
        description={bannerDescription}
      />
      <section className="w-full max-w-7xl mx-auto gap-2 justify-between h-full  flex flex-col">
        <BreadcrumbsComponent crumbs={crumbs} className="my-6" />

        <Overview
          description={
            localize({
              lang: lang as Lang,
              object: topic,
              key: "description",
            }) ?? undefined
          }
        />
        <MainIndicators />
        <SubTopicsSlider
          mainTopicId={topic?.id}
          sections={topic?.children_hierarchy}
        />
      </section>
    </div>
  );
}
