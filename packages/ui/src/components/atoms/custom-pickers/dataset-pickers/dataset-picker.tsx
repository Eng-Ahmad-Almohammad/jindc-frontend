"use client";

import { Card, CardBody, CardHeader, Spinner } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { DatasetPickerProps, PaginationComponent, cn } from "@workspace/ui";
import React from "react";
import { Controller, FieldValues, Path } from "react-hook-form";

export function DatasetPicker<T extends FieldValues>({
  control,
  name,
  label,
  className = "",
  onChange,
  defaultValue,
  isPending,
  data,
  page = 1,
  setPage = () => {},
}: DatasetPickerProps<T>) {
  const { locale } = useI18n();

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
            totalRecords={data?.data?.total ?? data?.data?.count ?? 0}
            page={page}
            pageSize={paginationLimit?.datasets}
            setPage={setPage}
          />
        </menu>
      )}
    />
  );
}
