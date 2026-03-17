"use client";

import { Skeleton } from "@heroui/react";
import type { Department } from "@workspace/types";
import { CustomDropdown } from "@workspace/ui";
import React from "react";
import type { Control, FieldValues, Path } from "react-hook-form";

export function DepartmentContent<
  TFieldValues extends FieldValues = FieldValues,
>({
  canSubmitDepartment,
  isDepartmentsPending,
  departments,
  lang,
  control,
  name,
}: {
  canSubmitDepartment?: boolean;
  isDepartmentsPending: boolean;
  departments: Department[];
  lang: "ar" | "en";
  control?: Control<TFieldValues>;
  name?: Path<TFieldValues>;
}) {
  if (!canSubmitDepartment || !control || !name) return null;

  if (isDepartmentsPending) {
    return <Skeleton className="h-10 w-full rounded-lg" />;
  }

  return (
    <CustomDropdown
      control={control}
      name={name}
      options={departments.map((dept) => ({
        id: dept.id ?? "",
        label:
          lang === "ar"
            ? (dept.name_ar ?? dept.name_en ?? "—")
            : (dept.name_en ?? dept.name_ar ?? "—"),
      }))}
    />
  );
}
