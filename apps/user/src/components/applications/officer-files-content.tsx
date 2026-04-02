"use client";

import { FileType, Uploader, useUploader } from "@js-empire/emperor-ui";
import { BASE_BACKEND_API } from "@/constants";
import { Button } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import React, { useEffect } from "react";
import { UploadCloud } from "lucide-react";

export function OfficerFilesContent({
  canUpload = false,
  officerFiles = [],
  onFilesChange,
  isRequired = false,
  requiredMessage,
}: {
  canUpload?: boolean;
  officerFiles?: { id?: string; file?: string | null }[];
  onFilesChange?: (files: File[]) => void;
  isRequired?: boolean;
  requiredMessage?: string;
}) {
  const { locale } = useI18n();
  const downloadLabel = locale.user.applications.serviceDetails.download;
  const { uploader } = locale.user.applications.externalExcelDetails;

  const files = officerFiles.filter(
    (file): file is { id?: string; file: string } =>
      typeof file?.file === "string" && file.file.length > 0,
  );

  const uploaderProps = useUploader({
    labelId: "external-excel-officer-files",
    fileTypes: ["pdf", "doc", "xls", "xlsx"] as unknown as FileType[],
    isRequired: false,
    isMulti: true,
    maxCount: 5,
    locales: locale.user.applications.uploader,
    labelContent: (
      <div className="pointer-events-none flex size-full flex-col items-center justify-center gap-2 rounded-md border border-dashed bg-primary/10 px-2 py-8 text-xs">
         <UploadCloud className="size-10 text-primary" />
         <p className="font-bold">{uploader.mainText}</p>
        <p className="opacity-70">{uploader.helpText}</p>
      </div>
    ),
  });

  useEffect(() => {
    if (!canUpload) return;
    const files =
      uploaderProps.files
        ?.map((file) => file.file)
        .filter((file): file is File => file instanceof File) ?? [];
    onFilesChange?.(files);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uploaderProps.files]);

  const uploadedFilesCount =
    uploaderProps.files
      ?.map((file) => file.file)
      .filter((file): file is File => file instanceof File).length ?? 0;
  const shouldShowRequiredMessage =
    canUpload && isRequired && files.length === 0 && uploadedFilesCount === 0;

  return canUpload ? (
    <div className="flex flex-col gap-2">
      <Uploader {...uploaderProps} hideErrorMessage />
      {shouldShowRequiredMessage ? (
        <p className="text-xs text-danger">
          {requiredMessage ?? "Please upload at least one file."}
        </p>
      ) : null}
    </div>
  ) : files.length === 0 ? (
    <span>—</span>
  ) : (
    <div className="flex flex-col gap-3">
      {files.map((file, index) => {
        const cleanedPath = file.file.split("/download")[0] || file.file;
        const fileName = cleanedPath.split("/").filter(Boolean).pop() || cleanedPath;
        const finalHref =
          file.file.startsWith("/api/") || file.file.startsWith("/files/")
            ? `${BASE_BACKEND_API}${file.file}`
            : file.file;

        return (
          <div
            key={file.id ?? `${file.file}-${index}`}
            className="flex justify-between gap-2"
          >
            <span className="break-all">{fileName}</span>
            <Button
              variant="bordered"
              color="primary"
              size="sm"
              as="a"
              href={finalHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit"
            >
              {downloadLabel}
            </Button>
          </div>
        );
      })}
    </div>
  );
}