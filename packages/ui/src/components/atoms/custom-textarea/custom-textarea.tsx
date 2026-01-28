"use client";

import { TextAreaProps, Textarea } from "@heroui/react";
import { cn } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

type CustomTextareaProps<T extends FieldValues> = TextAreaProps & {
  control: Control<T>;
  name: Path<T>;
};

export function CustomTextarea<T extends FieldValues>({
  control,
  name,
  className,
  classNames,
  ...props
}: CustomTextareaProps<T>) {
  const { locale } = useI18n();

  const { validation } = locale.common.global;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { invalid, error } }) => (
        <Textarea
          labelPlacement="outside-top"
          variant="faded"
          className={cn(className)}
          isInvalid={invalid}
          errorMessage={
            error?.message || validation?.required || "The value is invalid!"
          }
          classNames={{ label: "font-bold", ...classNames }}
          isClearable
          {...field}
          {...props}
        />
      )}
    />
  );
}
