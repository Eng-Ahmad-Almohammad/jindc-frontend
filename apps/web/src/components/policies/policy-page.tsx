"use client";

import { LandingHero } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { Skeleton } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useGetPolicy } from "@workspace/hooks";
import { Lang, localize, useI18n } from "@workspace/i18n";
import { Policy } from "@workspace/types";
import { Breadcrumb, BreadcrumbsComponent } from "@workspace/ui";
import { useParams } from "next/navigation";
import React from "react";

export function PolicyPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, lang } = useI18n();

  const { data: policyResponse, isPending } = useGetPolicy({
    BASE_BACKEND_API,
    policySlug: slug,
    isPublic: true,
  });

  const rawData = policyResponse?.data;
  const policyData = Array.isArray(rawData)
    ? rawData[0]
    : (rawData as Policy | undefined);
  const isEmpty = !isPending && !policyData;

  const { home } = locale.common.global.breadcrumbs;
  const { policies } = locale.web.footer;
  const { content: emptyContent } = locale.common.global.empty;

  const policyTitle = policyData
    ? localize({
        lang: lang as Lang,
        object: policyData,
        key: "title",
      })
    : policies;

  const crumbs: Breadcrumb[] = [
    { route: WebRoutes.HOME_PAGE, title: home },
    {
      route: WebRoutes.POLICIES_PAGE.replace("POLICY_SLUG", slug ?? ""),
      title: policyTitle || "",
    },
  ];

  return (
    <div className="flex flex-col">
      <LandingHero hideSearchInput />

      <section className="flex flex-col gap-6 lg:w-[83vw] w-full min-h-screen max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
        <BreadcrumbsComponent crumbs={crumbs} />

        {isPending && (
          <div className="flex flex-col gap-3">
            <Skeleton className="h-8 w-2/3 rounded-lg" />
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-4/5 rounded-lg" />
          </div>
        )}

        {isEmpty && (
          <p className="my-10 text-center text-gray-500">{emptyContent}</p>
        )}

        {!isPending && policyData && (
          <>
            <h1 className="text-2xl font-bold text-foreground">
              {localize({
                lang: lang as Lang,
                object: policyData,
                key: "title",
              })}
            </h1>

            <div className="text-foreground/80 whitespace-pre-wrap">
              {localize({
                lang: lang as Lang,
                object: policyData,
                key: "description",
              }) || emptyContent}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
