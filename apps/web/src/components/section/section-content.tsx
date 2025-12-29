"use client";
import {
  MainIndicators,
  Overview,
  TopicHeader,
} from "@/components";
import { BreadcrumbItem, Breadcrumbs } from "@heroui/react";
import { Lang, getLocales, localize, useI18n } from "@workspace/i18n";
import { Section } from "@workspace/types";
import Link from "next/link";
import React from "react";

export function SectionContent({ data }: { data: Section }) {
  const { lang } = useI18n();
  const locale = getLocales(lang as Lang);
  const { home } = locale.common.global.breadcrumbs;
  const bannerTitle =
    localize({
      lang: lang as Lang,
      object: data,
      key: "name",
    }) ?? "";
  const bannerDescription = data.children_hierarchy?.map((child) =>
    localize({
      lang: lang as Lang,
      object: child,
      key: "name",
    }),
  );
  return (
    <div className="w-full">
      <TopicHeader
        icon={data.topic_metadata?.icon}
        title={bannerTitle}
        description={bannerDescription?.join(", ") ?? ""}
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
              object: data,
              key: "name",
            })}
          </BreadcrumbItem>
        </Breadcrumbs>
        <Overview
          description={
            localize({
              lang: lang as Lang,
              object: data,
              key: "description",
            }) ?? undefined
          }
        />
        <MainIndicators />
      </section>
    </div>
  );
}
