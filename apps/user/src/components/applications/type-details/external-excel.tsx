import React from "react";
import type {
  ContentDetail,
  ReviewPoolAvailableAction,
  ReviewPoolItem,
} from "@workspace/types";
import { useI18n } from "@workspace/i18n";
import { Info } from "lucide-react";
import { DetailsCard } from "../details-card";
import { TemplateFilesContent } from "../models-files-content";
import { OfficerFilesContent } from "../officer-files-content";
export function ExternalExcel({
  details,
  actions,
}: {
  details: ReviewPoolItem;
  actions?: ReviewPoolAvailableAction[];
}) {
  const { locale } = useI18n();
  const { externalExcelDetails } = locale.user.applications;
  const content = (details?.content_object_detail ??
    null) as ContentDetail | null;
  const canUploadOfficerFiles = Boolean(
    actions?.some((action) =>
      action.payload_required_fields?.includes("filled_excel_files"),
    ),
  );

  const currentValueCard = [
    {
      icon: <Info className="size-4 shrink-0" />,
      title: externalExcelDetails.applicationNumber,
      content: content?.application_number ?? "—",
    },
    {
      icon: <Info className="size-4 shrink-0" />,
      title: externalExcelDetails.directorateArabic,
      content: content?.directorate?.name_ar ?? "—",
    },
    {
      icon: <Info className="size-4 shrink-0" />,
      title: externalExcelDetails.directorateEnglish,
      content: content?.directorate?.name_en ?? "—",
    },
    {
      icon: <Info className="size-4 shrink-0" />,
      title: externalExcelDetails.liaisonOfficerRoleAr,
      content: content?.liaison_officer_role?.name_ar ?? "—",
    },
    {
      icon: <Info className="size-4 shrink-0" />,
      title: externalExcelDetails.liaisonOfficerRoleEn,
      content: content?.liaison_officer_role?.name ?? "—",
      isSpanned: true,
    },
    {
      icon: <Info className="size-4 shrink-0" />,
      title: externalExcelDetails.note,
      content: content?.note ?? "—",
      isSpanned: true,
    },
    {
      icon: <Info className="size-4 shrink-0" />,
      title: externalExcelDetails.templateFile,
      content: <TemplateFilesContent templateFiles={content?.template_files ?? []} />,
      isSpanned: true,
    },
    {
      icon: <Info className="size-4 shrink-0" />,
      title: externalExcelDetails.officerFiles,
      content: (
        <OfficerFilesContent
          canUpload={canUploadOfficerFiles}
          officerFiles={content?.filled_excel_files ?? []}
          isRequired={canUploadOfficerFiles}
          requiredMessage={externalExcelDetails.officerFilesRequired}
        />
      ),
      isSpanned: true,
    },
  ];
  return <div>
    <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Info className="size-5 shrink-0 text-default-500" />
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
  </div>;
}