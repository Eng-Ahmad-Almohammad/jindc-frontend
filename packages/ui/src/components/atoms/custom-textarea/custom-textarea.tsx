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
  description,
  ...props
}: CustomTextareaProps<T>) {
  const { locale } = useI18n();

  const { validation } = locale.common.global;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { invalid, error } }) => (
        <>
          <Textarea
            labelPlacement="outside-top"
            isClearable={false}
            variant="faded"
            className={cn(className)}
            isInvalid={invalid}
            errorMessage={undefined}
            description={undefined}
            classNames={{
              label: "font-bold",
              ...classNames,
            }}
            {...field}
            {...props}
          />
          {(description || error?.message) && (
            <div className="flex justify-between w-full items-center text-xs px-2">
              <div>
                {error?.message && (
                  <span
                    className={cn(
                      "text-right text-danger",
                      classNames?.errorMessage,
                    )}
                  >
                    {error.message}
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
        </>
      )}
    />
  );
}
