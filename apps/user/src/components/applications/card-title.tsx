"use client";
import { normalizeApplicationContentTypeForLabels } from "@/constants";
import { getContentTypeObject, getServiceTypeObject } from "@/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { ReviewPoolItem } from "@workspace/types";
import React from "react";

export function CardTitle({ item }: { item: ReviewPoolItem }) {
  const { lang } = useI18n();
  const content_type_display = item.content_type_display ?? "";
  const serviceTypeKey =
    normalizeApplicationContentTypeForLabels(content_type_display);
  if (
    serviceTypeKey === "researcherapplication" ||
    serviceTypeKey === "requestdataapplication" ||
    serviceTypeKey === "externalentityexcelapplication"
  ) {
    return (
      <span className="font-bold text-start text-base text-foreground">
        {localize({
          key: "name",
          lang,
          object: getServiceTypeObject(content_type_display),
        })}
      </span>
    );
  } else {
    return (
      <span className="font-bold text-start text-base text-foreground">
        {localize({
          key: "name",
          lang,
          object: getContentTypeObject(content_type_display),
        })}
      </span>
    );
  }
}
