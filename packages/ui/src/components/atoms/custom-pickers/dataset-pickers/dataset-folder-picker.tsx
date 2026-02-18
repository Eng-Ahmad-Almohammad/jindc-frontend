"use client";

import { Spinner } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { ContentCard, DatasetFolderPickerProps, cn } from "@workspace/ui";
import React from "react";
import { Controller, FieldValues, Path } from "react-hook-form";

export function DatasetFolderPicker<T extends FieldValues>({
  control,
  name,
  label,
  className = "",
  onChange,
  defaultValue,
  isPending,
  data,
}: DatasetFolderPickerProps<T>) {
  const { locale } = useI18n();

  const { empty } = locale.common.global;

  return (
    <section className="w-full flex flex-col gap-5">
      <label htmlFor={name} className="font-medium w-full">
        {label}
      </label>

      <Controller
        control={control}
        name={name}
        defaultValue={defaultValue}
        render={({ field: { onChange: fieldOnChange, value: fieldValue } }) => (
          <menu
            className={cn(
              "grid gap-4 md:grid-cols-3 lg:grid-cols-5 w-full",
              className,
            )}
          >
            {data?.data?.results?.length === 0 && (
              <p className="text-center mx-auto my-10 col-span-full">
                {empty.folders}
              </p>
            )}

            {isPending && <Spinner color="primary" size="lg" />}

            {data?.data?.results?.map((folder) => {
              const isSelected = fieldValue === folder.id;

              return (
                <ContentCard
                  key={folder.id}
                  resource={folder}
                  resourceType="folder"
                  isPressable
                  onPress={() => {
                    const newValue = isSelected ? null : folder.id;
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
        )}
      />
    </section>
  );
}
