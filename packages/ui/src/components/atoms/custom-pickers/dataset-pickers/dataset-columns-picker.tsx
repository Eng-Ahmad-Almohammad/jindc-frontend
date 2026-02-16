/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button, Checkbox, Spinner } from "@heroui/react";
import { useGetDatasetDetails } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import {
  DatasetColumnCell,
  DatasetColumnsPickerProps,
  cn,
} from "@workspace/ui";
import React from "react";
import { ArrayPath, FieldValues, useFieldArray } from "react-hook-form";

export function DatasetColumnsPicker<T extends FieldValues>({
  control,
  name,
  label,
  className = "",
  defaultValue,
  BASE_BACKEND_API,
  datasetId,
}: DatasetColumnsPickerProps<T>) {
  const { locale } = useI18n();

  const { data: details, isPending } = useGetDatasetDetails({
    BASE_BACKEND_API,
    datasetId,
  });

  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: name as ArrayPath<T>,
  });

  const { addNewDataset } = locale.user.datasets;
  const { selectAll, deselectAll } = locale.common.global.buttons;

  const columns = details?.data?.columns ?? [];
  const allSelected = columns.length > 0 && fields.length === columns.length;

  const handleSelectAll = () => {
    columns.forEach((column) => {
      const isSelected = fields.some((field) => (field as any).name === column);
      if (!isSelected) {
        append({ name: column, label: column } as any);
      }
    });
  };

  const handleDeselectAll = () => replace([]);

  if (isPending) {
    return <Spinner color="primary" size="lg" className="mx-auto" />;
  }

  return (
    <section className="w-full flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3 flex-wrap my-5">
        <label htmlFor={name} className="text-xl font-bold text-foreground">
          {label}
        </label>

        <Button
          variant="ghost"
          color={"primary"}
          isDisabled={columns.length === 0}
          onPress={allSelected ? handleDeselectAll : handleSelectAll}
        >
          {allSelected ? deselectAll : selectAll}
        </Button>
      </div>

      <menu className="w-full flex gap-6 flex-wrap">
        {details?.data?.columns?.map((column) => {
          const isSelected = fields.some(
            (field) => (field as any).name === column,
          );

          return (
            <Checkbox
              key={column}
              size="lg"
              color="success"
              isSelected={isSelected}
              classNames={{
                base: cn(
                  "border border-gray-200 rounded-md transition-all duration-300 ease-out",
                  isSelected && "bg-success-100 border-success-400",
                ),
              }}
              onValueChange={() => {
                if (isSelected) {
                  remove(
                    fields.findIndex((field) => (field as any).name === column),
                  );
                } else {
                  append({
                    name: column,
                    label: column,
                  } as any);
                }
              }}
            >
              {column}
            </Checkbox>
          );
        })}
      </menu>

      <menu
        className={cn(
          "grid gap-4 md:grid-cols-3 lg:grid-cols-5 w-full",
          className,
        )}
      >
        {fields?.length === 0 && (
          <p className="text-center col-span-full my-10">
            {addNewDataset.noSelectedColumns}
          </p>
        )}

        {fields?.map((field, index) => {
          return (
            <DatasetColumnCell<T>
              key={field.id}
              control={control}
              name={name}
              index={index}
              defaultValue={defaultValue}
            />
          );
        })}
      </menu>
    </section>
  );
}
