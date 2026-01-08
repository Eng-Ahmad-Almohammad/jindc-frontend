import { LandingHero } from "@/components";
import { FlexmonsterViewer } from "@/components/flexmonster";
import { WebRoutes } from "@workspace/constants";
import { getLocales } from "@workspace/i18n";
import { PageCustomProps } from "@workspace/types";
import { Breadcrumb, BreadcrumbsComponent } from "@workspace/ui";
import React from "react";

export async function FlexLanding({ params }: PageCustomProps<{ id: string }>) {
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
    <section className="w-full flex flex-col gap-4 items-center">
      <LandingHero />
      <section className=" flex flex-col gap-4 items-center lg:w-[83vw] pb-10  px-13 lg:px-0 mx-auto w-full max-w-7xl">
        <BreadcrumbsComponent crumbs={crumbs} className="mt-6" />
        <FlexmonsterViewer />
      </section>
    </section>
  );
}
