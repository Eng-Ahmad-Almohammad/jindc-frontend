"use client";

import { LandingHero } from "@/components";
import { ApplicationDetailsBody } from "@/components/my-applications/application-details-body";
import type { WebApplicationDetailsLabels } from "@/types/web-application-details-labels";
import { Card, CardBody, CardHeader, Divider } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { type Lang, localize, useI18n } from "@workspace/i18n";
import { CitizenApplication } from "@workspace/types";
import { ApplicationStatusChip, BreadcrumbsComponent } from "@workspace/ui";
import { useSession } from "next-auth/react";
import React, { useEffect, useMemo } from "react";

export function ApplicationDetails({
  application,
  hideHero,
}: {
  application: CitizenApplication | null;
  hideHero?: boolean;
}) {
  const { locale, lang, dir } = useI18n();
  const { breadcrumbs, statisticalDataRequest } = locale.web.applications;
  const appLabels = locale.web.applications
    .applicationDetails as WebApplicationDetailsLabels;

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
      route: WebRoutes.PROFILE_MY_APPLICATIONS_PAGE,
    },
    {
      title: application?.application_number ?? "",
      route: WebRoutes.PROFILE_APPLICATION_DETAILS_PAGE.replace(
        "APPLICATION_ID",
        application?.id ?? "",
      ),
    },
  ];

  const reasonDisplay = useMemo(() => {
    if (!application?.reason) {
      return null;
    }
    const options = statisticalDataRequest.form.reasonOptions;
    if (application.reason in options) {
      return options[application.reason as keyof typeof options];
    }
    return application.reason;
  }, [application?.reason, statisticalDataRequest.form.reasonOptions]);

  const { serviceLabel, departmentName, directorateName } = useMemo(() => {
    return {
      serviceLabel:
        localize({
          lang: lang as Lang,
          object: application,
          key: "service_instruction_text",
        }) || "",
      directorateName:
        localize({
          lang: lang as Lang,
          object: application,
          key: "directorate_name",
        }) || "",
      departmentName:
        localize({
          lang: lang as Lang,
          object: application,
          key: "department_name",
        }) || "",
    };
  }, [application, lang]);

  if (status !== "authenticated") {
    return null;
  }

  const dateOpts: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
  };

  const createdAtLabel = locale.web.applications.myApplications.table.createdAt;

  const content = (
    <section
      dir={dir}
      lang={lang}
      className={
        hideHero
          ? "flex w-full flex-col gap-6"
          : "mx-auto flex w-full max-w-7xl flex-col gap-6 rounded-lg px-13 pb-10 lg:w-[83vw] lg:px-0"
      }
    >
      {!hideHero && <BreadcrumbsComponent crumbs={crumbs} className="my-6" />}

      <Card
        dir={dir}
        className="overflow-hidden border border-default-200 shadow-lg dark:border-default-100"
      >
        <CardHeader className="flex flex-col gap-4 bg-linear-to-br from-primary-50/80 to-transparent px-6 py-6 dark:from-primary-950/40 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="text-xl font-bold text-foreground sm:text-2xl">
              {appLabels.title}
            </h1>
            {application ? (
              <>
                <p className="text-xs font-medium uppercase tracking-wide text-default-500">
                  {appLabels.applicationNumber}
                </p>
                <p className="font-mono text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                  {application.application_number || "—"}
                </p>
              </>
            ) : null}
          </div>
          {application?.status ? (
            <div className="shrink-0 pt-1">
              <ApplicationStatusChip status={application.status} />
            </div>
          ) : null}
        </CardHeader>

        <Divider />

        {application ? (
          <ApplicationDetailsBody
            application={application}
            reasonDisplay={reasonDisplay}
            serviceLabel={serviceLabel}
            directorateName={directorateName}
            departmentName={departmentName}
            createdAtLabel={createdAtLabel}
            dateOpts={dateOpts}
          />
        ) : (
          <CardBody className="px-4 py-6 sm:px-6">
            <p className="py-8 text-center text-default-500">—</p>
          </CardBody>
        )}
      </Card>
    </section>
  );

  if (hideHero) {
    return content;
  }

  return (
    <section
      dir={dir}
      lang={lang}
      className="flex w-full flex-col items-center gap-4"
    >
      <LandingHero />
      {content}
    </section>
  );
}
