"use client";

import { LandingHero } from "@/components";
import { getMediaFileDownloadUrl } from "@/constants";
import { Button } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { CitizenApplication } from "@workspace/types";
import { ApplicationStatusChip, BreadcrumbsComponent } from "@workspace/ui";
import { Download } from "lucide-react";
import { useSession } from "next-auth/react";
import React, { useEffect } from "react";

export function ApplicationDetails({
  application,
  hideHero,
}: {
  application: CitizenApplication | null;
  hideHero?: boolean;
}) {
  const { locale } = useI18n();
  const { breadcrumbs, applicationDetails } = locale.web.applications;
  const { title, reason, downloadAttachment } = applicationDetails;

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

  if (status !== "authenticated") {
    return null;
  }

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
        <h1 className="text-xl font-bold mb-6">{title}</h1>

        {application ? (
          <div className="flex flex-col gap-2">
            <p>
              <span className="font-medium text-default-500">
                {applicationDetails.applicationNumber}:{" "}
              </span>
              {application?.application_number || "-"}
            </p>

            <p className="flex items-center gap-2">
              <span className="font-medium text-default-500">
                {locale.web.applications.myApplications.table.status}:{" "}
              </span>
              {application.status ? (
                <ApplicationStatusChip status={application.status} />
              ) : (
                "-"
              )}
            </p>

            <p>
              <span className="font-medium text-default-500">
                {locale.web.applications.myApplications.table.createdAt}:{" "}
              </span>
              {application.created_at
                ? new Date(application.created_at).toLocaleDateString()
                : "-"}
            </p>

            {application.reason && (
              <p>
                <span className="font-medium text-default-500">{reason}: </span>
                {application.reason}
              </p>
            )}

            {application.proof_document && (
              <div className="flex flex-col gap-2">
                <span className="font-medium text-default-500">
                  {applicationDetails.attachment}:
                </span>
                <Button
                  size="sm"
                  color="primary"
                  variant="solid"
                  as="a"
                  href={getMediaFileDownloadUrl(application.proof_document)}
                  target="_blank"
                  rel="noopener noreferrer"
                  startContent={<Download className="size-4" />}
                >
                  {downloadAttachment}
                </Button>
              </div>
            )}
          </div>
        ) : (
          <p className="text-default-500">-</p>
        )}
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
