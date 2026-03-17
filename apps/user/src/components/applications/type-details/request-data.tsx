"use client";
import {
  DepartmentContent,
  DetailsCard,
  DirectorateContent,
  OutputContent,
} from "@/components";
import {
  useGetPublicApplicationDepartments,
  useGetPublicApplicationDirectorates,
} from "@/hooks";
import { localize, useI18n } from "@workspace/i18n";
import type {
  ContentDetail,
  Department,
  Directorate,
  ReviewPoolItem,
} from "@workspace/types";
import { Info } from "lucide-react";
import React, { useMemo } from "react";
import type { Control } from "react-hook-form";
import { useWatch } from "react-hook-form";

function DepartmentSection({
  canSubmitDepartment,
  formControl,
  lang,
  isDepartmentsPending,
  departmentsResponse,
}: {
  canSubmitDepartment?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  formControl?: Control<any, any>;
  lang: "ar" | "en";
  isDepartmentsPending: boolean;
  departmentsResponse: Awaited<
    ReturnType<typeof useGetPublicApplicationDepartments>
  >["data"];
}) {
  if (!canSubmitDepartment || !formControl) return null;

  const departmentArray: Department[] = (() => {
    if (!departmentsResponse) return [];
    const payload = departmentsResponse.data;
    if (Array.isArray(payload)) return payload as Department[];
    if (payload && typeof payload === "object" && "data" in payload) {
      const data = (payload as { data?: unknown }).data;
      if (Array.isArray(data)) return data as Department[];
    }
    return [];
  })();

  return (
    <DepartmentContent
      canSubmitDepartment
      isDepartmentsPending={isDepartmentsPending}
      departments={departmentArray}
      lang={lang}
      control={formControl}
      name="department_id"
    />
  );
}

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
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  formControl?: Control<any, any>;
}) {
  const { locale, lang } = useI18n();
  const { requestDataDetails } = locale.user.applications;
  const content = (details?.content_object_detail ??
    null) as ContentDetail | null;

  const { data: directoratesResponse, isPending: isDirectoratesPending } =
    useGetPublicApplicationDirectorates();
  const directorates = useMemo(() => {
    if (!canChangeDirectorate) return [];
    return directoratesResponse?.data ?? [];
  }, [canChangeDirectorate, directoratesResponse?.data]);

  const directorateArray: Directorate[] = useMemo(() => {
    if (Array.isArray(directorates)) return directorates;

    if (
      directorates !== null &&
      typeof directorates === "object" &&
      "data" in directorates
    ) {
      const data = (directorates as { data?: unknown }).data;
      if (Array.isArray(data)) return data as Directorate[];
    }

    return [];
  }, [directorates]);

  // Don't call hooks conditionally; watch only when we have a form control
  const selectedDirectorateId = useWatch({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    control: (formControl as any) ?? undefined,
    name: "directorate_id",
  }) as string | undefined;

  const { data: departmentsResponse, isPending: isDepartmentsPending } =
    useGetPublicApplicationDepartments(
      canSubmitDepartment ? selectedDirectorateId : undefined,
    );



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
          lang={lang}
          control={formControl}
          name="directorate_id"
        />
      ) : (
        localize({
          key: "directorate_name",
          object: content,
          lang,
        }) ?? "—"
      ),
      isSpanned: true,
    },

    {
      icon: <Info className="size-4 shrink-0" />,
      title: requestDataDetails.dataDescriptionArabic,
      content: content?.service_instruction_text_ar ?? "—",
      isSpanned: true,
    },
    {
      icon: <Info className="size-4 shrink-0" />,
      title: requestDataDetails.dataDescriptionEnglish,
      content: content?.service_instruction_text_en ?? "—",
      isSpanned: true,
    },
    ...(canSubmitDepartment
      ? [
          {
            icon: <Info className="size-4 shrink-0" />,
            title: requestDataDetails.department,
            content: (
              <DepartmentSection
                canSubmitDepartment={canSubmitDepartment}
                formControl={formControl}
                lang={lang}
                isDepartmentsPending={isDepartmentsPending}
                departmentsResponse={departmentsResponse}
              />
            ),
            isSpanned: true,
          },
        ]
      : []),

    ...(canSubmitOutput
      ? [
          {
            icon: <Info className="size-4 shrink-0" />,
            title: requestDataDetails.outputText,
            content: (
              <OutputContent
                canSubmitOutput
                control={formControl}
                outputTextName="output_text"
                outputAttachmentsName="output_attachments"
                outputTextLabel={requestDataDetails.outputText}
                outputAttachmentsLabel={requestDataDetails.outputAttachments}
                uploaderLocales={locale.user.applications.uploader}
              />
            ),
            isSpanned: true,
          },
        ]
      : []),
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
