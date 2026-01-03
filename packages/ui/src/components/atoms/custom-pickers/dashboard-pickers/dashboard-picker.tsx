"use client";

import { Card, CardBody, Spinner } from "@heroui/react";
import { useGetAvailableDashboards } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { DashboardPickerProps, cn } from "@workspace/ui";
import React from "react";
import { Controller, FieldValues, Path } from "react-hook-form";

export function DashboardPicker<T extends FieldValues>({
  control,
  name,
  label,
  BASE_BACKEND_API,
  className = "",
  onChange,
  defaultValue,
}: DashboardPickerProps<T>) {
  const { locale } = useI18n();
  const { data, isPending } = useGetAvailableDashboards({
    BASE_BACKEND_API,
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

          {data?.data?.length === 0 && <p>{empty.dashboards}</p>}

          {data?.data?.map((dashboard) => {
            const isSelected = fieldValue === dashboard?.id;

            return (
              <Card
                shadow="sm"
                key={dashboard?.id}
                onPress={() => {
                  const newValue = isSelected ? null : dashboard?.id;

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
                    {dashboard?.dashboard_title}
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
