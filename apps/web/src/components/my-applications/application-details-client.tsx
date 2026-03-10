"use client";

import { LandingHero } from "@/components";
import { useGetApplicationDetails } from "@/hooks";
import { Skeleton } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import { useSession } from "next-auth/react";
import React, { useEffect } from "react";

export function ApplicationDetailsClient({ id }: { id: string }) {
  const { locale } = useI18n();
  const { breadcrumbs } = locale.web.applications;
  const { title } = locale.web.applications.applicationDetails;

  const { data, isPending } = useGetApplicationDetails({ id });
  const application = data?.data;

  const { data: session, status } = useSession();
  const { push } = useCustomRouter();

  useEffect(() => {
    if (status === "unauthenticated" || (!session && status !== "loading")) {
      push({ href: WebRoutes.LOGIN_PAGE });
    }
  }, [status, session, push]);

  const crumbs = [
    { title: breadcrumbs.home, route: WebRoutes.HOME_PAGE },
    {
      title: breadcrumbs.myApplications,
      route: WebRoutes.MY_APPLICATIONS_PAGE,
    },
    {
      title: application?.id ?? id ?? title,
      route: WebRoutes.APPLICATION_DETAILS_PAGE.replace("APPLICATION_ID", id),
    },
  ];

  if (status === "loading" || status === "unauthenticated") {
    return null;
  }

  return (
    <section className="flex w-full flex-col gap-4 items-center">
      <LandingHero />

      <section className="flex flex-col gap-6 lg:w-[83vw] pb-10 px-13 lg:px-0 mx-auto rounded-lg w-full max-w-7xl">
        <BreadcrumbsComponent crumbs={crumbs} className="my-6" />

        <div className="rounded-2xl shadow-md bg-white dark:bg-dark-gray-2 p-6">
          <h1 className="text-xl font-bold mb-6">{title}</h1>

          {isPending ? (
            <div className="flex flex-col gap-2">
              <Skeleton className="h-8 w-full rounded-lg" />
              <Skeleton className="h-8 w-full rounded-lg" />
              <Skeleton className="h-8 w-full rounded-lg" />
            </div>
          ) : application ? (
            <div className="flex flex-col gap-2">
              <p>
                <span className="font-medium text-default-500">ID: </span>
                {application.id}
              </p>
              <p>
                <span className="font-medium text-default-500">
                  {locale.web.applications.myApplications.table.type}:{" "}
                </span>
                {application?.application_number || "-"}
              </p>
              <p>
                <span className="font-medium text-default-500">
                  {locale.web.applications.myApplications.table.status}:{" "}
                </span>
                {application.status || "-"}
              </p>
              <p>
                <span className="font-medium text-default-500">
                  {locale.web.applications.myApplications.table.createdAt}:{" "}
                </span>
                {application.created_at
                  ? new Date(application.created_at).toLocaleDateString()
                  : "-"}
              </p>
            </div>
          ) : (
            <p className="text-default-500">-</p>
          )}
        </div>
      </section>
    </section>
  );
}
