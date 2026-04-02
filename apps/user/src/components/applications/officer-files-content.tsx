"use client";

import { Uploader, useUploader } from "@js-empire/emperor-ui";
import { BASE_BACKEND_API } from "@/constants";
import { Button } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import React, { useMemo, useEffect } from "react";
import { Download, Trash2, UploadCloud } from "lucide-react";
import {
  useController,
  type Control,
} from "react-hook-form";
import type { ApplicationNotesSchema } from "@/schemas";

export function OfficerFilesContent({
  canUpload = false,
  officerFiles = [],
  formControl,
  onFilesChange,

}: {
  canUpload?: boolean;
  officerFiles?: { id?: string; file?: string | null }[];
  formControl: Control<ApplicationNotesSchema>;
  onFilesChange?: (files: File[]) => void;
  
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
    fileTypes: ["sheet"],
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

  const { field: officerFilesField } = useController({
    control: formControl,
    name: "officer_files",
  });

  useEffect(() => {
    if (!canUpload) return;
    const files =
      uploaderProps.files
        ?.map((file) => file.file)
        .filter((file): file is File => file instanceof File) ?? [];
    onFilesChange?.(files);
    officerFilesField.onChange(files);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uploaderProps.files]);

  const uploadedFiles = useMemo(() => {
    return (
      uploaderProps.files?.filter(
        (f): f is { file: File; url?: string } =>
          f?.file instanceof File && typeof f.file.name === "string",
      ) ?? []
    );
  }, [uploaderProps.files]);

  return canUpload ? (
    <div className="flex flex-col gap-2">
      <Uploader {...uploaderProps} hideErrorMessage hideListing />

      

      {uploadedFiles.length > 0 ? (
        <div className="flex flex-col gap-3">
          {uploadedFiles.map((uploadedFile, index) => {
            const fileName = uploadedFile.file.name;
            const href = uploadedFile.url;

            return (
              <div
                key={`${fileName}-${index}`}
                className="flex justify-between gap-2"
              >
                <span className="break-all">{fileName}</span>

                <div className="flex items-center gap-2">
                  {href ? (
                    <Button
                      variant="bordered"
                      color="primary"
                      size="sm"
                      as="a"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-fit"
                      startContent={<Download className="size-4" />}
                    >
                      {downloadLabel}
                    </Button>
                  ) : null}

                  <Button
                    color="danger"
                    variant="ghost"
                    size="sm"
                    onPress={() =>
                      uploaderProps.handleClearFile(uploadedFile.file.name)
                    }
                    startContent={<Trash2 className="size-4" />}
                  >
                    {locale.common.global.buttons.delete}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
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
              startContent={<Download className="size-4" />}

            >
              {downloadLabel}
            </Button>
          </div>
        );
      })}
    </div>
  );
}