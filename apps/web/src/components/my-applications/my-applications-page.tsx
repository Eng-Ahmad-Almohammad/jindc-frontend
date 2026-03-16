"use client";

import { LandingHero } from "@/components";
import { ApplicationsFilter, ApplicationsTable } from "@/components";
import { useGetMyApplications } from "@/hooks";
import { Skeleton } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import { useSession } from "next-auth/react";
import React, { useEffect } from "react";

export function MyApplicationsPage({ hideHero }: { hideHero?: boolean }) {
  const { locale } = useI18n();
  const { data: session, status } = useSession();
  const { push } = useCustomRouter();

  const { breadcrumbs } = locale.web.applications;
  const { title, empty } = locale.web.applications.myApplications;

  const { data, isPending } = useGetMyApplications();
  const applications = data?.data ?? [];

  useEffect(() => {
    if (status === "unauthenticated" || (!session && status !== "loading")) {
      push({ href: WebRoutes.LOGIN_PAGE });
    }
  }, [status, session, push]);

  if (status === "loading" || status === "unauthenticated") {
    return null;
  }

  const crumbs = [
    { title: breadcrumbs.home, route: WebRoutes.HOME_PAGE },
    {
      title: breadcrumbs.myApplications,
      route: WebRoutes.PROFILE_MY_APPLICATIONS_PAGE,
    },
  ];

  const content = (
    <section
      className={
        hideHero
          ? "flex flex-col gap-6 w-full"
          : "flex flex-col gap-6 lg:w-[83vw] pb-10 px-13 lg:px-0 mx-auto rounded-lg w-full max-w-7xl"
      }
    >
      {!hideHero && <BreadcrumbsComponent crumbs={crumbs} className="my-6" />}

      <div className="rounded-2xl shadow-md bg-white dark:bg-dark-gray-2 p-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-xl font-bold">{title}</h1>
              <ApplicationsFilter />
            </div>

            {isPending ? (
              <div className="flex flex-col gap-2">
                {Array.from({ length: 5 })?.map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full rounded-lg" />
                ))}
              </div>
            ) : applications.length === 0 ? (
              <p className="py-10 text-center text-default-500">{empty}</p>
            ) : (
              <ApplicationsTable applications={applications} />
            )}
          </div>
        </div>
      </section>
  );

  if (hideHero) {
    return content;
  }

  return (
    <section className="flex w-full flex-col gap-4 items-center">
      <LandingHero />
      {content}
    </section>
  );
}
