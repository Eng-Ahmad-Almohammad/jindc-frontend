"use client";

import { BASE_BACKEND_API } from "@/constants";
import { Button } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Download } from "lucide-react";
import React from "react";

export function TemplateFilesContent({
  templateFiles,
}: {
  templateFiles: { id?: string; file?: string | null }[];
}) {
  const { locale } = useI18n();
  const downloadLabel = locale.user.applications.serviceDetails.download;

  const files = templateFiles.filter(
    (file): file is { id?: string; file: string } =>
      typeof file?.file === "string" && file.file.length > 0,
  );

  return (
    files.length === 0 ? (
      <span>—</span>
    ) : (
      <div className="flex flex-col gap-3">
        {files.map((file, index) => {
          const cleanedPath = file.file.split("/download")[0] || file.file;
          const fileName =
            cleanedPath.split("/").filter(Boolean).pop() || cleanedPath;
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
                startContent={<Download className="size-4" />}
                className="w-fit"
              >
                {downloadLabel}
              </Button>
            </div>
          );
        })}
      </div>
    )
  );
}