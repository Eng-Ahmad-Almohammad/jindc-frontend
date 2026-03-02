"use client";

import { DatePicker, DatePickerProps } from "@heroui/react";
import { parseDate } from "@internationalized/date";
import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

const RequiredLabel = ({ label }: { label: string }) => (
  <span className="inline-flex items-center gap-1">
    <span>{label}</span>
    <span className="text-danger">*</span>
  </span>
);

type CustomDatePickerProps<T extends FieldValues> = Omit<
  DatePickerProps,
  "value" | "onChange"
> & {
  control: Control<T>;
  name: Path<T>;
  isRequired?: boolean;
};

/**
 * Date picker wired to react-hook-form. Form value is an ISO date string (YYYY-MM-DD).
 * Uses HeroUI DatePicker under the hood.
 */
export function CustomDatePicker<T extends FieldValues>({
  control,
  name,
  label,
  className,
  classNames,
  isRequired = true,
  ...props
}: CustomDatePickerProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const valueStr =
          field.value !== undefined &&
          field.value !== null &&
          field.value !== ""
            ? String(field.value)
            : null;

        let calendarValue: ReturnType<typeof parseDate> | null = null;

        if (valueStr) {
          try {
            calendarValue = parseDate(valueStr);
          } catch {
            calendarValue = null;
          }
        }

        return (
          <DatePicker
            {...props}
            labelPlacement="outside-top"
            variant="faded"
            radius="sm"
            showMonthAndYearPickers
            className={className}
            classNames={classNames}
            label={
              isRequired && typeof label === "string"
                ? RequiredLabel({ label })
                : label
            }
            value={calendarValue}
            isInvalid={fieldState.invalid}
            errorMessage={fieldState.error?.message}
            onChange={(date) => {
              field.onChange(date ? date.toString() : "");
            }}
          />
        );
      }}
    />
  );
}
