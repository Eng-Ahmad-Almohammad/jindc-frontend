"use client";

import { Spinner } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { ContentCard, DashboardPlacementPickerProps, cn } from "@workspace/ui";
import React from "react";
import { FieldValues, Path, useController } from "react-hook-form";

export function DashboardPlacementPicker<T extends FieldValues>({
  control,
  name,
  label,
  className = "",
  onChange,
  defaultValue,
  isPending,
  data,
}: DashboardPlacementPickerProps<T>) {
  const { locale } = useI18n();

  const { empty } = locale.common.global;

  const {
    field: { onChange: fieldOnChange, value: fieldValue },
  } = useController({ control, name, defaultValue });

  return (
    <section className="w-full flex flex-col gap-5">
      <label htmlFor={name} className="font-medium w-full">
        {label}
      </label>

      <menu
        className={cn(
          "grid gap-4 md:grid-cols-3 lg:grid-cols-5 w-full",
          className,
        )}
      >
        {data?.data?.sections?.length === 0 && (
          <p className="text-center mx-auto my-10 col-span-full">
            {empty.placements}
          </p>
        )}

        {isPending && <Spinner color="primary" size="lg" />}

        {data?.data?.sections?.map((section) => {
          const isSelected =
            String(fieldValue ?? "") === String(section?.id ?? "");

          return (
            <ContentCard
              key={section?.id}
              resource={section}
              resourceType="topic"
              isPressable
              onPress={() => {
                const newValue = isSelected ? "" : String(section?.id ?? "");
                fieldOnChange(newValue);
                if (onChange) onChange(newValue as T[Path<T>] | null);
              }}
              className={cn(
                "border border-gray-200 transition-all duration-300 ease-out",
                isSelected && "bg-success-100 border-success-400",
              )}
            />
          );
        })}
      </menu>
    </section>
  );
}
