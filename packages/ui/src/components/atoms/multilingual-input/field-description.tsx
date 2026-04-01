"use client";

import { cn } from "@heroui/react";
import { MultilingualInputProps } from "@workspace/ui";
import React from "react";
import { FieldValues, useFormState } from "react-hook-form";

export function FieldDescription<T extends FieldValues = FieldValues>({
  control,
  nameAr,
  nameEn,
  errorMessage,
  classNames,
  description,
}: MultilingualInputProps<T>) {
  const formState = useFormState({ control });

  const errorAr = formState.errors[nameAr]?.message as string | undefined;
  const errorEn = formState.errors[nameEn]?.message as string | undefined;
  const displayError = errorMessage || errorAr || errorEn || undefined;

  const errorMessageClassName =
    classNames && "errorMessage" in classNames
      ? classNames.errorMessage
      : undefined;

  const descriptionClassName =
    classNames && "description" in classNames
      ? classNames.description
      : undefined;

  return (
    <div
      className="flex justify-between w-full items-center text-xs px-2 min-h-5"
      aria-live="polite"
    >
      <div>
        {displayError && (
          <span className={cn("text-left text-danger", errorMessageClassName)}>
            {displayError}
          </span>
        )}
      </div>

      <div>
        {description && (
          <span className={cn("text-right", descriptionClassName)}>
            {description}
          </span>
        )}
      </div>
    </div>
  );
}
