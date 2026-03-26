"use client";

import { ApplicationDetailField } from "@/components/my-applications/application-detail-field";
import { getMediaFileDownloadUrl } from "@/constants";
import type { WebApplicationDetailsLabels } from "@/types/web-application-details-labels";
import { Button, CardBody } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { CitizenApplication } from "@workspace/types";
import { fileNameFromApplicationDownloadPath } from "@workspace/utils";
import { Download, FileDown } from "lucide-react";
import React from "react";

export function ApplicationDetailsBody({
  application,
  reasonDisplay,
  serviceLabel,
  directorateName,
  departmentName,
  createdAtLabel,
  dateOpts,
}: {
  application: CitizenApplication;
  reasonDisplay: string | null;
  serviceLabel: string | undefined;
  directorateName: string | undefined;
  departmentName: string | undefined;
  createdAtLabel: string;
  dateOpts: Intl.DateTimeFormatOptions;
}) {
  const { locale, lang } = useI18n();

  const appLabels = locale.web.applications
    .applicationDetails as WebApplicationDetailsLabels;

  return (
    <CardBody className="flex w-full flex-col items-start gap-10 px-4 py-6 sm:px-6">
      <section className="flex w-full flex-col items-start gap-4">
        <h2 className="w-full text-start text-sm font-bold text-primary">
          {appLabels.sectionRequest}
        </h2>

        <div className="grid w-full gap-3 sm:grid-cols-2">
          <ApplicationDetailField label={appLabels.applicationType}>
            {appLabels.applicationTypes[application.application_type] ?? "—"}
          </ApplicationDetailField>
          <ApplicationDetailField label={appLabels.service}>
            {serviceLabel?.trim() ? serviceLabel : "—"}
          </ApplicationDetailField>
          <ApplicationDetailField
            label={appLabels.details}
            className="sm:col-span-2"
          >
            {application.details?.trim() ? (
              <span className="whitespace-pre-wrap font-normal">
                {application.details}
              </span>
            ) : (
              "—"
            )}
          </ApplicationDetailField>
          {reasonDisplay ? (
            <ApplicationDetailField label={appLabels.reason}>
              {reasonDisplay}
            </ApplicationDetailField>
          ) : null}
          <ApplicationDetailField label={appLabels.termsAccepted}>
            {application.terms_accepted ? appLabels.yes : appLabels.no}
          </ApplicationDetailField>
        </div>
      </section>

      <section className="flex w-full flex-col items-start gap-4">
        <h2 className="w-full text-start text-sm font-bold text-primary">
          {appLabels.sectionOrganization}
        </h2>
        <div className="grid w-full gap-3 sm:grid-cols-2">
          <ApplicationDetailField label={appLabels.directorate}>
            {directorateName?.trim() ? directorateName : "—"}
          </ApplicationDetailField>
          {(application.department_name_en ||
            application.department_name_ar) && (
            <ApplicationDetailField label={appLabels.department}>
              {departmentName?.trim() ? departmentName : "—"}
            </ApplicationDetailField>
          )}
        </div>
      </section>

      <section className="flex w-full flex-col items-start gap-4">
        <h2 className="w-full text-start text-sm font-bold text-primary">
          {appLabels.sectionTimeline}
        </h2>
        <div className="grid w-full gap-3 sm:grid-cols-2">
          <ApplicationDetailField label={createdAtLabel}>
            {application.created_at
              ? new Date(application.created_at).toLocaleDateString(
                  lang === "ar" ? "ar" : undefined,
                  dateOpts,
                )
              : "—"}
          </ApplicationDetailField>
          <ApplicationDetailField label={appLabels.updatedAt}>
            {application.updated_at
              ? new Date(application.updated_at).toLocaleDateString(
                  lang === "ar" ? "ar" : undefined,
                  dateOpts,
                )
              : "—"}
          </ApplicationDetailField>
        </div>
      </section>

      {application.created_by ? (
        <section className="flex w-full flex-col items-start gap-4">
          <h2 className="w-full text-start text-sm font-bold text-primary">
            {appLabels.applicantSection}
          </h2>
          <div className="grid w-full gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <ApplicationDetailField label={appLabels.applicantName}>
              {application.created_by.full_name || "—"}
            </ApplicationDetailField>
            <ApplicationDetailField
              label={appLabels.applicantEmail}
              className="sm:col-span-2 lg:col-span-1"
            >
              <span className="break-all font-normal">
                {application.created_by.email || "—"}
              </span>
            </ApplicationDetailField>
            <ApplicationDetailField label={appLabels.applicantPhone}>
              {application.created_by.phone_number || "—"}
            </ApplicationDetailField>
          </div>
        </section>
      ) : null}

      {application.proof_document ? (
        <section className="flex w-full flex-col items-start gap-4">
          <h2 className="w-full text-start text-sm font-bold text-primary">
            {appLabels.sectionDocuments}
          </h2>
          <div className="flex w-full flex-col items-start gap-3 rounded-xl border border-default-200 bg-default-50/50 p-4 dark:border-default-100 dark:bg-default-50/10 sm:flex-row sm:items-start">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <FileDown className="size-5" />
              </span>
              <span className="text-sm font-medium">
                {appLabels.attachment}
              </span>
            </div>
            <Button
              size="sm"
              color="primary"
              variant="solid"
              as="a"
              href={getMediaFileDownloadUrl(application.proof_document)}
              target="_blank"
              rel="noopener noreferrer"
              startContent={<Download className="size-4" />}
              className="shrink-0"
            >
              {appLabels.downloadAttachment}
            </Button>
          </div>
        </section>
      ) : null}

      {application.output &&
        (application.output.output_text?.trim() ||
          (application.output.attachments &&
            application.output.attachments.length > 0)) && (
          <section className="flex w-full flex-col items-start gap-4">
            <h2 className="w-full text-start text-sm font-bold text-primary">
              {appLabels.sectionOutcome}
            </h2>
            {application.output.output_text?.trim() ? (
              <div className="w-full rounded-xl border border-default-200 bg-content1/60 p-4 text-start dark:border-default-100">
                <span className="block text-start text-xs font-semibold uppercase tracking-wide text-default-500">
                  {appLabels.outputText}
                </span>
                <p className="mt-3 whitespace-pre-wrap text-start text-sm leading-relaxed text-foreground">
                  {application.output.output_text}
                </p>
              </div>
            ) : null}

            {application?.output?.attachments &&
            application.output.attachments.length > 0 ? (
              <div className="flex w-full flex-col items-start gap-2">
                <p className="w-full text-start text-xs font-semibold uppercase tracking-wide text-default-500">
                  {appLabels.outputAttachments}
                </p>
                <ul className="flex w-full flex-col items-stretch gap-2">
                  {application.output.attachments.map((attachment) => (
                    <li key={attachment.id} className="w-full">
                      <div className="flex w-full flex-col items-start gap-3 rounded-xl border border-default-200 bg-content1/60 p-4 transition-colors hover:bg-default-100/80 dark:border-default-100 dark:hover:bg-default-50/10 sm:flex-row sm:items-start">
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-success/15 text-success">
                            <FileDown className="size-5" />
                          </span>
                          <span className="truncate text-sm font-medium text-foreground">
                            {fileNameFromApplicationDownloadPath(
                              attachment.file,
                            )}
                          </span>
                        </div>
                        <Button
                          size="sm"
                          color="primary"
                          variant="flat"
                          as="a"
                          href={getMediaFileDownloadUrl(attachment.file)}
                          target="_blank"
                          rel="noopener noreferrer"
                          startContent={<Download className="size-4" />}
                          className="shrink-0"
                        >
                          {appLabels.downloadFile}
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>
        )}
    </CardBody>
  );
}
