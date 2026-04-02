"use client";
import {
  DepartmentSection,
  DetailsCard,
  DirectorateContent,
  OutputContent,
  OutputReadonly,
} from "@/components";
import {
  useGetPublicApplicationDepartments,
  useGetPublicApplicationDirectorates,
} from "@/hooks";
import { ApplicationNotesSchema } from "@/schemas";
import { localize, useI18n } from "@workspace/i18n";
import type {
  ContentDetail,
  Directorate,
  ReviewPoolItem,
} from "@workspace/types";
import { Info } from "lucide-react";
import React, { useMemo } from "react";
import type { Control } from "react-hook-form";
import { useWatch } from "react-hook-form";

export function RequestData({
  details,
  canChangeDirectorate,
  canSubmitDepartment,
  canSubmitOutput,
  formControl,
}: {
  details: ReviewPoolItem;
  canChangeDirectorate?: boolean;
  canSubmitDepartment?: boolean;
  canSubmitOutput?: boolean;
  formControl?: Control<ApplicationNotesSchema>;
}) {
  const { locale, lang } = useI18n();
  const { requestDataDetails } = locale.user.applications;
  const downloadLabel = locale.user.applications.serviceDetails.download;
  const content = (details?.content_object_detail ??
    null) as ContentDetail | null;
  const existingOutput = useMemo(() => {
    const output = (content as unknown as { output?: unknown })?.output;
    if (!output || typeof output !== "object") return null;

    const outputObj = output as {
      output_text?: unknown;
      attachments?: unknown;
    };
    return outputObj;
  }, [content]);
  const { data: directoratesResponse, isPending: isDirectoratesPending } =
    useGetPublicApplicationDirectorates();
  const directorates = useMemo(() => {
    if (!canChangeDirectorate) return [];
    return directoratesResponse?.data ?? [];
  }, [canChangeDirectorate, directoratesResponse?.data]);
  // NOTE: content comes from backend and can include output payloads.

  const directorateArray: Directorate[] = useMemo(() => {
    if (Array.isArray(directorates)) return directorates;

    if (
      directorates !== null &&
      typeof directorates === "object" &&
      "data" in directorates
    ) {
      const data = (directorates as { data?: Directorate[] }).data;
      if (Array.isArray(data)) return data;
    }

    return [];
  }, [directorates]);

  // Don't call hooks conditionally; watch only when we have a form control
  const selectedDirectorateId = useWatch({
    control: formControl ?? undefined,
    name: "directorate_id",
  });

  const { data: departmentsResponse, isPending: isDepartmentsPending } =
    useGetPublicApplicationDepartments(
      canSubmitDepartment ? selectedDirectorateId : undefined,
    );
  // NOTE: content comes from backend and can include output payloads.
  const currentValueCard = [
    {
      icon: <Info className="size-4 shrink-0" />,
      title: requestDataDetails.applicationNumber,
      content: content?.application_number ?? "—",
    },
    {
      icon: <Info className="size-4 shrink-0" />,
      title: requestDataDetails.purpose,
      content: content?.reason ?? "—",
    },
    {
      icon: <Info className="size-4 shrink-0" />,
      title: requestDataDetails.directorate,
      content: canChangeDirectorate ? (
        <DirectorateContent
          canChangeDirectorate={canChangeDirectorate}
          isDirectoratesPending={isDirectoratesPending}
          directorates={directorateArray}
          control={formControl}
          name="directorate_id"
        />
      ) : (
        (localize({
          key: "directorate_name",
          object: content,
          lang,
        }) ?? "—")
      ),
      isSpanned: true,
    },

    {
      icon: <Info className="size-4 shrink-0" />,
      title: requestDataDetails.dataDescriptionArabic,
      content: content?.details ?? "—",
      isSpanned: true,
    },

    {
      icon: <Info className="size-4 shrink-0" />,
      title: requestDataDetails.department,
      content: canSubmitDepartment ? (
        <DepartmentSection
          canSubmitDepartment={canSubmitDepartment}
          formControl={formControl}
          lang={lang}
          isDepartmentsPending={isDepartmentsPending}
          departmentsResponse={departmentsResponse}
        />
      ) : (
        (localize({
          key: "department_name",
          object: content,
          lang,
        }) ?? "—")
      ),
      isSpanned: true,
    },

    {
      icon: <Info className="size-4 shrink-0" />,
      title: requestDataDetails.outputText,
      content: canSubmitOutput ? (
        <OutputContent
          canSubmitOutput
          control={formControl}
          outputTextName="output_text"
          outputAttachmentsName="output_attachments"
          outputTextLabel={requestDataDetails.outputText}
          outputAttachmentsLabel={requestDataDetails.outputAttachments}
          uploaderLocales={locale.user.applications.uploader}
          existingOutput={existingOutput}
          canSubmitDepartment={canSubmitDepartment}
          downloadLabel={downloadLabel}
        />
      ) : (
        <OutputReadonly
          content={content}
          requestDataDetails={requestDataDetails}
          downloadLabel={downloadLabel}
        />
      ),
      isSpanned: true,
    },
  ];
  return (
    <div className="space-y-4">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Info className="size-5 shrink-0 text-default-500" />
        {locale.user.applications.requestDataDetails.title}
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {currentValueCard?.map((card) => {
          const { isSpanned, ...cardProps } = card;
          return isSpanned ? (
            <div key={cardProps.title} className="sm:col-span-2">
              <DetailsCard {...cardProps} />
            </div>
          ) : (
            <DetailsCard key={cardProps.title} {...cardProps} />
          );
        })}
      </div>
    </div>
  );
}
