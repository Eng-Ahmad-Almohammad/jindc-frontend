"use client";

import { Card, CardBody, CardHeader, Spinner } from "@heroui/react";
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

  const { empty, labels } = locale.common.global;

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
            "grid gap-4 md:grid-cols-3 lg:grid-cols-4 w-full",
            className,
          )}
        >
          <label
            htmlFor={name}
            className="text-xl font-bold w-full col-span-full"
          >
            {label}
          </label>

          {data?.data?.results?.length === 0 && <p>{empty.datasets}</p>}

          {data?.data?.results?.map((dataset) => {
            const isSelected = fieldValue === dataset.id;

            return (
              <Card
                shadow="none"
                key={dataset.id}
                onPress={() => {
                  const newValue = isSelected ? null : dataset.id;

                  fieldOnChange(newValue);

                  if (onChange)
                    onChange({
                      value: newValue as T[Path<T>] | null,
                      superset_table_name: dataset.table_name,
                    });
                }}
                isPressable
                className={cn(
                  "border border-gray-200 transition-all duration-300 ease-out",
                  isSelected && "bg-success-100 border-success-400",
                )}
              >
                <CardHeader>
                  <p className="text-lg font-bold text-start">
                    {dataset.table_name}
                  </p>
                </CardHeader>

                <CardBody>
                  <p className="text-sm font-medium text-start text-gray-500">
                    {labels.tableId}
                    {dataset.id}
                  </p>
                </CardBody>
              </Card>
            );
          })}

          <PaginationComponent
            totalRecords={data?.data?.total || 0}
            page={page}
            pageSize={paginationLimit?.datasets}
            setPage={setPage}
          />
        </menu>
      )}
    />
  );
}
