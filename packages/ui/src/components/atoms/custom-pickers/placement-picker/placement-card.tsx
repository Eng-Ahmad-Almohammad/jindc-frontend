"use client";

import { Card, CardBody, CardHeader } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { PlacementCardProps, PlacementType, cn } from "@workspace/ui";
import React from "react";

const placementTypeMapping: Record<string, string> = {
  main: "main",
  governorates: "gov",
  topics: "topic",
  sections: "section",
} as const;

export function PlacementCard({
  isSelected,
  place,
  fieldValue,
  fieldOnChange,
  onChange,
  placementType,
  isMultiple = true,
}: PlacementCardProps) {
  const { lang, locale } = useI18n();

  const { currentCount, maxAllowedCount } = locale.user.kpis.addNewKPI;

  return (
    <Card
      shadow="sm"
      onPress={() => {
        const currentValues =
          fieldValue || ([] as { id: string; place: string; name?: string }[]);

        const newValue = isSelected
          ? isMultiple
            ? currentValues.filter(
                (value: { id: string; place: string; name?: string }) =>
                  value?.id !== place?.id,
              )
            : []
          : isMultiple
            ? [
                ...currentValues,
                {
                  id: place?.id,
                  name:
                    localize({
                      lang,
                      key: "name",
                      object: place,
                    }) || "",
                  place: placementTypeMapping[placementType] as PlacementType,
                },
              ]
            : [
                {
                  id: place?.id,
                  name:
                    localize({
                      lang,
                      key: "name",
                      object: place,
                    }) || "",
                  place: placementTypeMapping[placementType] as PlacementType,
                },
              ];

        fieldOnChange(newValue);

        if (onChange) onChange(newValue);
      }}
      isPressable
      className={cn(
        "border border-gray-200 transition-all duration-300 ease-out",
        isSelected && "bg-success-100 border-success-400",
      )}
    >
      <CardHeader>
        <p className="font-medium text-start">
          {localize({
            lang,
            key: "name",
            object: place,
          })}
        </p>
      </CardHeader>

      <CardBody className="flex flex-col gap-1 text-gray-500">
        <p className="text-xs font-medium text-start">
          {currentCount}: {place?.current_count || 0}
        </p>
        <p className="text-xs font-medium text-start">
          {maxAllowedCount}: {place?.max_allowed || 0}
        </p>
      </CardBody>
    </Card>
  );
}
