"use client";

import { TimeInput, TimeInputProps } from "@heroui/react";
import { cn } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

type CustomTimeInputProps<T extends FieldValues> = TimeInputProps & {
  control: Control<T>;
  name: Path<T>;
};

export function CustomTimeInput<T extends FieldValues>({
  control,
  name,
  className,
  classNames,
  ...props
}: CustomTimeInputProps<T>) {
  const { locale } = useI18n();

  const { validation } = locale.common.global;

  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange, value, ...field },
        fieldState: { invalid, error },
      }) => (
        <TimeInput
          labelPlacement="outside"
          variant="faded"
          hourCycle={24}
          className={cn(className)}
          isInvalid={invalid}
          errorMessage={
            error?.message || validation?.required || "The value is invalid!"
          }
          classNames={{ base: "!p-0", label: "font-bold", ...classNames }}
          value={value}
          onChange={onChange}
          {...field}
          {...props}
        />
      )}
    />
  );
}
