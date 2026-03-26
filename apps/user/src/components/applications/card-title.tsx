"use client";
import { normalizeApplicationContentTypeForLabels } from "@/constants";
import { getServiceTypeObject } from "@/hooks";
import { reviewPoolItemToNameObject } from "@/utils";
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
    serviceTypeKey === "requestdataapplication"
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
  } else
    return (
      <span className="font-bold text-start text-base text-foreground">
        {localize({
          key: "name",
          lang,
          object: reviewPoolItemToNameObject(item),
        })}
      </span>
    );
}
