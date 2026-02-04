"use client";

import { TextAreaProps, Textarea } from "@heroui/react";
import { cn } from "@heroui/react";
import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

type CustomTextareaProps<T extends FieldValues> = TextAreaProps & {
  control: Control<T>;
  name: Path<T>;
  withCounter?: boolean;
};

export function CustomTextarea<T extends FieldValues>({
  control,
  name,
  className,
  classNames,
  description,
  withCounter = false,
  ...props
}: CustomTextareaProps<T>) {
  const getCounterDescription = (value: string) => {
    const maxLength = props?.maxLength;

    if (withCounter) {
      return `${value?.length || 0} / ${maxLength || 1000}`;
    }

    return undefined;
  };

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { invalid, error } }) => (
        <section className={cn("w-full flex flex-col gap-2", className)}>
          <Textarea
            labelPlacement="outside-top"
            isClearable={false}
            variant="faded"
            isInvalid={invalid}
            errorMessage={undefined}
            description={getCounterDescription(field?.value as string)}
            classNames={{
              helperWrapper: withCounter && "!text-end",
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
        </section>
      )}
    />
  );
}
