"use client";

import { Input, InputProps } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

type CustomInputProps<T extends FieldValues> = Omit<
  InputProps,
  "value" | "onValueChange" | "onChange"
> & {
  control: Control<T>;
  name: Path<T>;
  onChange?: (value: string) => void;
};

export function CustomInput<T extends FieldValues>({
  control,
  name,
  errorMessage,
  onChange,
  ...props
}: CustomInputProps<T>) {
  const { locale } = useI18n();

  const { shared } = locale.common.forms;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Input
          {...field}
          {...props}
          labelPlacement="outside"
          variant="faded"
          radius="sm"
          isInvalid={fieldState.invalid}
          errorMessage={errorMessage || shared.requiredField}
          value={
            field.value !== undefined && field.value !== null
              ? field.value.toString()
              : ""
          }
          onValueChange={(value) => {
            if (props.type === "number") {
              const numValue = value === "" ? undefined : Number(value);
              field.onChange(numValue);
              onChange?.(value);
            } else {
              field.onChange(value);
              onChange?.(value);
            }
          }}
        />
      )}
    />
  );
}
