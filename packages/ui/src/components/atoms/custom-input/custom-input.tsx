"use client";

import { Input, InputProps } from "@heroui/react";
import { cn } from "@heroui/react";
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
  description,
  className,
  classNames,
  ...props
}: CustomInputProps<T>) {
  const { locale } = useI18n();


  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const displayError =
          errorMessage || fieldState?.error?.message || undefined;

        return (
          <div className="flex flex-col gap-1">
            <Input
              {...field}
              {...props}
              className={cn(className)}
              labelPlacement="outside"
              variant="faded"
              radius="sm"
              isInvalid={fieldState.invalid}
              errorMessage={undefined}
              description={undefined}
              classNames={{
                label: "font-bold",
                ...classNames,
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
            {(description || displayError) && (
              <div className="flex justify-between w-full items-center text-xs px-2">
                <div>
                  {displayError && (
                    <span
                      className={cn(
                        "text-left text-danger",
                        classNames?.errorMessage,
                      )}
                    >
                      {fieldState?.error?.message}
                    </span>
                  )}
                </div>
                <div>
                  {description && (
                    <span className={cn("text-right", classNames?.description)}>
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
