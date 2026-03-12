"use client";
import { DetailsCard } from "@/components";
import { getHelpCenterMediaFileDownloadUrl } from "@/constants";
import { getServiceTypeObject } from "@/hooks";
import { Button } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { ContentDetail, ReviewPoolItem } from "@workspace/types";
import { Download, Info } from "lucide-react";
import React from "react";

export function Service({
  details,
  content_type_display,
}: {
  details: ReviewPoolItem;
  content_type_display: string;
}) {
  const { locale, lang } = useI18n();
  const { serviceDetails } = locale.user.applications;
  const serviceTypeObject = getServiceTypeObject(content_type_display);
  const content = (details?.content_object_detail ??
    null) as ContentDetail | null;
  const getProofDocumentDisplayName = (path?: string | null) => {
    if (!path) return "—";
    const cleanedPath = path.split("/download")[0] || path;
    const filename =
      cleanedPath.split("/").filter(Boolean).pop() || cleanedPath;
    const baseName = filename.split(".").slice(0, -1).join(".") || filename;

    const match = baseName.match(/^(.*--[a-zA-Z0-9]{2})/);
    if (match && match[1]) return match[1];

    return baseName;
  };
  const currentValueCard = [
    {
      icon: <Info className="size-4 shrink-0" />,
      title: serviceDetails.applicationNumber,
      content: content?.application_number ?? "—",
    },
    {
      icon: <Info className="size-4 shrink-0" />,
      title: serviceDetails.email,
      content: content?.created_by?.email ?? "—",
    },

    {
      icon: <Info className="size-4 shrink-0" />,
      title: serviceDetails.attachemnts,
      content: (
        <div className="flex flex-col gap-3">
          <span className="break-all">
            {getProofDocumentDisplayName(content?.proof_document)}
          </span>
          {content?.proof_document && (
            <Button
              size="sm"
              color="primary"
              variant="solid"
              as="a"
              href={getHelpCenterMediaFileDownloadUrl(content.proof_document)}
              target="_blank"
              rel="noopener noreferrer"
              startContent={<Download className="size-4" />}
            >
              {serviceDetails.download}
            </Button>
          )}
        </div>
      ),
    },
    {
      icon: <Info className="size-4 shrink-0" />,
      title: serviceDetails.phone,
      content: content?.created_by?.phone_number ? (
        <span dir="ltr" className="inline-block">
          {content.created_by.phone_number}
        </span>
      ) : (
        "—"
      ),
    },
    {
      icon: <Info className="size-4 shrink-0" />,
      title: serviceDetails.reason,
      content: content?.reason ?? "—",
      isSpanned: true,
    },
  ];
  return (
    <div className="space-y-4">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Info className="size-5 shrink-0 text-default-500" />
        {serviceDetails.title}
        {localize({ key: "name", lang: lang, object: serviceTypeObject })}
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {currentValueCard.map((card) => {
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
