// import { FlexmonsterViewer } from "@/components/flexmonster";
import { WebRoutes } from "@workspace/constants";
import { getLocales } from "@workspace/i18n";
import { PageCustomProps } from "@workspace/types";
import { Breadcrumb, BreadcrumbsComponent } from "@workspace/ui";
import React from "react";

export default async function FlexmonsterPage({
  params,
}: PageCustomProps<{ id: string }>) {
  const { lang } = await params;
  const locale = getLocales(lang);

  const { breadcrumbs } = locale.common.global;

  const crumbs: Breadcrumb[] = [
    {
      title: breadcrumbs.home,
      route: WebRoutes.HOME_PAGE,
    },
    {
      title: breadcrumbs.flexmonster,
      route: WebRoutes.FLEXMONSTER_PAGE,
    },
  ];

  return (
    <section className="w-full flex flex-col gap-4 items-center p-5">
      <BreadcrumbsComponent crumbs={crumbs} className="mt-6" />
      {/* <FlexmonsterViewer /> */}
    </section>
  );
}
