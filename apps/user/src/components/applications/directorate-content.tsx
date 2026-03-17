"use client";

import { Skeleton } from "@heroui/react";
import { CustomDropdown } from "@workspace/ui";
import React from "react";
import type { DirectorateContentProps } from "@/types/directorate-content";
import type { FieldValues } from "react-hook-form";

export function DirectorateContent<TFieldValues extends FieldValues = FieldValues>({
  canChangeDirectorate,
  isDirectoratesPending,
  directorates,
  lang,
  control,
  name,
}: DirectorateContentProps<TFieldValues>) {
  if (!canChangeDirectorate || !control || !name) {
    const first = directorates[0];
    if (!first) return <>{""}</>;
    return (
      <>
        {lang === "ar"
          ? first.name_ar ?? first.name_en ?? "—"
          : first.name_en ?? first.name_ar ?? "—"}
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
        label: lang === "ar"
          ? d.name_ar ?? d.name_en ?? "—"
          : d.name_en ?? d.name_ar ?? "—",
      }))}
    />
  );
}

