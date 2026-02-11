"use client";

import { Card, CardBody, Spinner } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useGetAvailableDatasets } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { DatasetPickerProps, PaginationComponent, cn } from "@workspace/ui";
import React, { useState } from "react";
import { Controller, FieldValues, Path } from "react-hook-form";

export function DatasetPicker<T extends FieldValues>({
  control,
  name,
  label,
  BASE_BACKEND_API,
  className = "",
  onChange,
  defaultValue,
}: DatasetPickerProps<T>) {
  const { locale } = useI18n();
  const [page, setPage] = useState(1);
  const { data, isPending } = useGetAvailableDatasets({
    BASE_BACKEND_API,
    page,
  });

  const { empty } = locale.common.global;

  if (isPending) {
    return <Spinner color="primary" size="lg" />;
  }

  return (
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
          <label htmlFor={name} className="font-medium w-full col-span-full">
            {label}
          </label>

          {data?.data?.results?.length === 0 && <p>{empty.datasets}</p>}

          {data?.data?.results?.map((dataset) => {
            const isSelected = fieldValue === dataset.id;

            return (
              <Card
                shadow="sm"
                key={dataset.id}
                onPress={() => {
                  const newValue = isSelected ? null : dataset.id;

                  fieldOnChange(newValue);

                  if (onChange) onChange(newValue as T[Path<T>] | null);
                }}
                isPressable
                className={cn(
                  "border border-gray-200 transition-all duration-300 ease-out",
                  isSelected && "bg-success-100 border-success-400",
                )}
              >
                <CardBody>
                  <p className="text-sm font-medium text-start">
                    {dataset.table_name}
                  </p>
                </CardBody>
              </Card>
            );
          })}

          <PaginationComponent
            totalRecords={data?.data?.count || 0}
            page={page}
            pageSize={paginationLimit?.datasets}
            setPage={setPage}
          />
        </menu>
      )}
    />
  );
}
