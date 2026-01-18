"use client";

import { Input, InputProps } from "@heroui/react";
import { cn } from "@heroui/react";
import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

type CustomInputProps<T extends FieldValues> = InputProps & {
  control: Control<T>;
  name: Path<T>;
};

export function CustomInput<T extends FieldValues>({
  control,
  name,
  className,
  classNames,
  ...props
}: CustomInputProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange, value, ...field },
        fieldState: { invalid, error },
      }) => (
        <Input
          labelPlacement="outside"
          variant="faded"
          type="text"
          className={cn(className)}
          isInvalid={invalid}
          errorMessage={error?.message || "The value is invalid!"}
          classNames={{ label: "font-bold", ...classNames }}
          value={value}
          onValueChange={onChange}
          {...field}
          {...props}
        />
      )}
    />
  );
}
