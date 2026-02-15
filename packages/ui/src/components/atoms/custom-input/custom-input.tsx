"use client";

import { Input, InputProps } from "@heroui/react";
import { cn } from "@heroui/react";
import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

type CustomInputProps<T extends FieldValues> = Omit<
  InputProps,
  "value" | "onValueChange" | "onChange"
> & {
  control: Control<T>;
  name: Path<T>;
  onChange?: (value: string) => void;
  isRequired?: boolean;
  withCounter?: boolean;
};

const RequiredLabel = ({ label }: { label: string }) => (
  <span className="inline-flex items-center gap-1">
    <span>{label}</span>
    <span className="text-danger">*</span>
  </span>
);

export function CustomInput<T extends FieldValues>({
  control,
  name,
  onChange,
  description,
  className,
  classNames,
  label,
  withCounter = false,
  isRequired = true,
  ...props
}: CustomInputProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        return (
          <div className="flex flex-col gap-1">
            <Input
              {...field}
              {...props}
              className={cn(className)}
              labelPlacement="outside-top"
              variant="faded"
              radius="sm"
              isInvalid={fieldState.invalid}
              errorMessage={undefined}
              label={
                isRequired && typeof label === "string"
                  ? RequiredLabel({ label })
                  : label
              }
              classNames={{
                ...classNames,
                helperWrapper: withCounter && "!text-end",
              }}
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
            {(description || fieldState?.error?.message) && (
              <div className="flex justify-between w-full items-center text-xs px-2">
                <div>
                  {fieldState?.error?.message && (
                    <span
                      className={cn(
                        "text-right text-danger",
                        classNames?.errorMessage,
                      )}
                    >
                      {fieldState?.error?.message}
                    </span>
                  )}
                </div>
                <div>
                  {description && (
                    <span className={cn("text-left", classNames?.description)}>
                      {description}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      }}
    />
  );
}
