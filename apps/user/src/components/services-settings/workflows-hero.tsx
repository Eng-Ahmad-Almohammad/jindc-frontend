"use client";

import { useGetWorkflowDetails } from "@/hooks";
import { Skeleton } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent, HeroCard } from "@workspace/ui";
import { useParams } from "next/navigation";
import React from "react";

export function WorkflowsHero() {
  const { locale, lang } = useI18n();
  const params = useParams();

  const workflowId = params?.workflowId as string;

  const { home } = locale.common.global.breadcrumbs;
  const { routes } = locale.user.home;

  const { data, isPending } = useGetWorkflowDetails({ workflowId });

  const workflowName =
    localize({
      lang,
      key: "name",
      object: data?.data,
    }) || "";

  const crumbs = [
    { route: UserRoutes.HOME_PAGE, title: home },
    {
      route: UserRoutes.SERVICES_SETTINGS_DEFAULT_TIMES_PAGE,
      title: routes?.servicesSettings ?? "Services Settings",
    },
    {
      route: UserRoutes.WORKFLOW_DETAILS_PAGE.replace(
        "WORKFLOW_ID",
        workflowId ?? "",
      ),
      title: workflowName || "",
    },
  ];

  if (isPending) {
    return (
      <section className="flex flex-col gap-4">
        <Skeleton className="h-8 w-64 rounded" />
        <Skeleton className="h-24 w-full rounded-lg" />
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-4">
      <BreadcrumbsComponent crumbs={crumbs} />

      <HeroCard>
        <h1 className="text-xl font-bold text-brand-steel">{workflowName}</h1>
      </HeroCard>
    </section>
  );
}
