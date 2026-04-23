"use client";

import { Card, CardBody, Spinner } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { AvailableDashboard } from "@workspace/types";
import { DashboardPickerProps, PaginationComponent, cn } from "@workspace/ui";
import React from "react";
import { Controller, FieldValues, Path } from "react-hook-form";

export function DashboardPicker<T extends FieldValues>({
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
  showPagination = true,
}: DashboardPickerProps<T>) {
  const { locale } = useI18n();

  const { empty } = locale.common.global;

  const rawDashboards = data?.data as
    | AvailableDashboard[]
    | { results?: AvailableDashboard[] }
    | undefined;
  const dashboardsList = Array.isArray(rawDashboards)
    ? rawDashboards
    : rawDashboards?.results ?? [];
  const totalRecords = data?.count ?? 0;

  if (isPending) {
    return <Spinner color="primary" size="lg" />;
  }

  return (
    <>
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

            {dashboardsList.length === 0 && <p>{empty.dashboards}</p>}

            {dashboardsList.map((dashboard) => {
              const isSelected =
                String(fieldValue ?? "") === String(dashboard?.id ?? "");

            return (
              <Card
                shadow="sm"
                key={dashboard?.id}
                onPress={() => {
                  const newValue = isSelected
                    ? ""
                    : String(dashboard?.id ?? "");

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

      {showPagination ? (
        <PaginationComponent
          totalRecords={totalRecords}
          page={page}
          pageSize={paginationLimit?.dashboards}
          setPage={setPage}
        />
      ) : null}
    </>
  );
}
