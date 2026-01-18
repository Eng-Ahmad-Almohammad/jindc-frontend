"use client";

import { TextAreaProps, Textarea } from "@heroui/react";
import { cn } from "@heroui/react";
import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

type CustomTextareaProps = TextAreaProps & {
  control: Control<FieldValues>;
  name: Path<FieldValues>;
};

export function CustomTextarea({
  control,
  name,
  className,
  classNames,
  ...props
}: CustomTextareaProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { invalid, error } }) => (
        <Textarea
          labelPlacement="outside"
          variant="faded"
          className={cn(className)}
          isInvalid={invalid}
          errorMessage={error?.message || "The value is invalid!"}
          classNames={{ label: "font-bold", ...classNames }}
          isClearable
          {...field}
          {...props}
        />
      )}
    />
  );
}
