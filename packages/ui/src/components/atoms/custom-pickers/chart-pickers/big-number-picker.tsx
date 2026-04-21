"use client";

import { Card, CardBody, Spinner } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { BigNumberPickerProps, PaginationComponent, cn } from "@workspace/ui";
import React from "react";
import { Controller, FieldValues, Path } from "react-hook-form";

export function BigNumberPicker<T extends FieldValues>({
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
}: BigNumberPickerProps<T>) {
  const { locale } = useI18n();

  const { empty } = locale.common.global;

  const totalRecords =
    data?.data?.count ?? data?.data?.total ?? 0;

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
            <label
              htmlFor={name}
              className="text-xl font-bold w-full col-span-full mb-5"
            >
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
                  <CardBody className="p-4 flex flex-col gap-2">
                    <p className="font-bold text-start">{chart.slice_name}</p>
                    <p className="text-sm text-start text-gray-500">{chart.id}</p>
                  </CardBody>
                </Card>
              );
            })}
          </menu>
        )}
      />

      <PaginationComponent
        totalRecords={totalRecords}
        page={page}
        pageSize={paginationLimit?.charts}
        setPage={setPage}
      />
    </>
  );
}
