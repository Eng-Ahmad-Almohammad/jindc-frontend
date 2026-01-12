"use client";
import { BASE_BACKEND_API } from "@/constants";
import { WebRoutes } from "@workspace/constants";
import { useGetDataset } from "@workspace/hooks";
import { getLocales, localize, useI18n } from "@workspace/i18n";
import { Dataset } from "@workspace/types";
import { Breadcrumb, BreadcrumbsComponent } from "@workspace/ui";
import React from "react";

export function BreadcrumbsFlexmonsterWrapper({ id }: { id: string }) {
  const { lang } = useI18n();
  const locale = getLocales(lang);
  const { data: dataset } = useGetDataset({
    BASE_BACKEND_API: BASE_BACKEND_API,
    datasetId: id,
  });
  console.log(dataset);
  const { breadcrumbs } = locale.common.global;

  // Type assert dataset data to Dataset type since the hook returns generic type
  const datasetData = dataset?.data as Dataset;
  const datasetName =
    localize({
      lang,
      key: "name",
      object: datasetData,
    }) || "";
  const folderName =
    localize({
      lang,
      key: "title",
      object: datasetData?.node_hierarchy,
    }) || "";
  const sectionName =
    localize({
      lang,
      key: "title",
      object: datasetData?.node_hierarchy?.parent,
    }) || "";
  const topicName =
    localize({
      lang,
      key: "title",
      object: datasetData?.node_hierarchy?.parent?.parent,
    }) || "";

  const crumbs: Breadcrumb[] = [
    {
      title: breadcrumbs.home,
      route: WebRoutes.HOME_PAGE,
    },

    {
      title: topicName,
      route:
        WebRoutes.TOPIC_PAGE?.replace(
          "TOPIC_ID",
          datasetData?.node_hierarchy?.parent?.parent?.id || "",
        ) || "",
    },

    {
      title: sectionName,
      route:
        WebRoutes.SECTION_PAGE?.replace(
          "SECTION_ID",
          datasetData?.node_hierarchy?.parent?.id || "",
        )?.replace(
          "TOPIC_ID",
          datasetData?.node_hierarchy?.parent?.parent?.id || "",
        ) || "",
    },
    {
      title: folderName,
      isDisabled: true,
      route: "",
    },
    {
      title: datasetName,
      route: WebRoutes.FLEXMONSTER_PAGE,
    },
  ];
  return (
    <section className="w-full flex flex-col gap-4 items-center">
      <BreadcrumbsComponent crumbs={crumbs} />
    </section>
  );
}
