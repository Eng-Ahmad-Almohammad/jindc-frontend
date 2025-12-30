"use client";

import { Card, CardBody, Spinner } from "@heroui/react";
import { useGetAvailableCharts } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BigNumberPickerProps, cn } from "@workspace/ui";
import React from "react";
import { Controller, FieldValues, Path } from "react-hook-form";

export function BigNumberPicker<T extends FieldValues>({
  control,
  name,
  label,
  BASE_BACKEND_API,
  className = "",
  onChange,
  defaultValue,
}: BigNumberPickerProps<T>) {
  const { locale } = useI18n();

  const { data, isPending } = useGetAvailableCharts({
    BASE_BACKEND_API,
    chart_type: "big_number",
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

          {data?.data?.results?.map((chart) => {
            const isSelected = fieldValue === chart.id;

            return (
              <Card
                shadow="sm"
                key={chart?.id}
                onPress={() => {
                  const newValue = isSelected ? null : chart?.id;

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
                    {chart.slice_name}
                  </p>
                </CardBody>
              </Card>
            );
          })}
        </menu>
      )}
    />
  );
}
