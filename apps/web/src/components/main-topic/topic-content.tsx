"use client";

import {
  MainIndicators,
  Overview,
  SubTopicsSlider,
  TopicHeader,
} from "@/components";
import { BreadcrumbItem, Breadcrumbs } from "@heroui/react";
import { Lang, getLocales, localize, useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";
import Link from "next/link";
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
  return (
    <div className="w-full">
      <TopicHeader
        icon={topic?.topic_metadata?.icon}
        title={bannerTitle}
        description={bannerDescription}
      />
      <section className="w-full max-w-7xl mx-auto gap-2 justify-between h-full  flex flex-col">
        <Breadcrumbs className="my-6" size="lg">
          <BreadcrumbItem
            as={Link}
            href={`/${lang}`}
            className="cursor-pointer hover:text-primary transition-colors"
          >
            {home}
          </BreadcrumbItem>
          <BreadcrumbItem className="text-gray-600">
            {localize({
              lang: lang as Lang,
              object: topic,
              key: "name",
            })}
          </BreadcrumbItem>
        </Breadcrumbs>
        <Overview
          description={
            localize({
              lang: lang as Lang,
              object: topic,
              key: "description",
            }) ?? undefined
          }
        />
        <MainIndicators place="topic" />
        <SubTopicsSlider
          mainTopicId={topic?.id}
          sections={topic?.children_hierarchy}
        />
      </section>
    </div>
  );
}
