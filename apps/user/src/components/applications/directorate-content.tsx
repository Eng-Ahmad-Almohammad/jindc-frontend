"use client";

import type { DirectorateContentProps } from "@/types/directorate-content";
import { Skeleton } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { CustomDropdown } from "@workspace/ui";
import React from "react";
import type { FieldValues } from "react-hook-form";

export function DirectorateContent<
  TFieldValues extends FieldValues = FieldValues,
>({
  canChangeDirectorate,
  isDirectoratesPending,
  directorates,
  control,
  name,
}: DirectorateContentProps<TFieldValues>) {
  const { lang } = useI18n();
  if (!canChangeDirectorate || !control || !name) {
    const first = directorates[0];
    if (!first) return <>{""}</>;
    return (
      <>
        {localize({
          key: "name",
          lang,
          object: first,
        })}
      </>
    );
  }

  if (isDirectoratesPending) {
    return <Skeleton className="h-10 w-full rounded-lg" />;
  }

  return (
    <CustomDropdown
      control={control}
      name={name}
      options={directorates.map((d) => ({
        id: d.id as string,
        label:
          localize({
            key: "name",
            lang,
            object: d,
          }) ?? "",
      }))}
    />
  );
}
