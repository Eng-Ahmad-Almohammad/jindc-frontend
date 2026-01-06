"use client";
import { MainIndicators, Overview, TopicHero } from "@/components";
import { FolderAccordion } from "@/components";
import { WebRoutes } from "@workspace/constants";
// import { BreadcrumbItem, Breadcrumbs } from "@heroui/react";
import { Lang, getLocales, localize, useI18n } from "@workspace/i18n";
import { Folder, Section } from "@workspace/types";
import { BreadcrumbsComponent } from "@workspace/ui";
import React from "react";

export function SectionContent({ data }: { data?: Section | null }) {
  const { lang } = useI18n();
  const locale = getLocales(lang as Lang);
  const { home } = locale.common.global.breadcrumbs;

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
  console.log(data, "data");
  const crumbs = [
    { route: WebRoutes.HOME_PAGE, title: home },
    {
      route: WebRoutes.TOPIC_PAGE?.replace("TOPIC_ID", data?.parent as string),
      title:
        localize({
          lang: lang as Lang,
          object: data,
          key: "name",
        }) || "",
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
      <section className="w-full max-w-7xl mx-auto gap-2 justify-between h-full  flex flex-col">
        {/* <Breadcrumbs className="my-6" size="lg">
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
        </Breadcrumbs> */}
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
        <MainIndicators place="section" />
        <FolderAccordion data={data?.children_hierarchy || ([] as Folder[])} />
      </section>
    </div>
  );
}
