"use client";

import { InputProps, TextAreaProps } from "@heroui/react";
import { cn } from "@heroui/react";
import { MultilingualInputProps } from "@workspace/ui";
import React from "react";
import { FieldValues } from "react-hook-form";

import { ArabicFields } from "./arabic-fields";
import { EnglishFields } from "./english-fields";
import { FieldDescription } from "./field-description";

export function MultilingualInput<T extends FieldValues = FieldValues>(
  props: MultilingualInputProps<T>,
) {
  const {
    withTitle = true,
    className,
    classNames,
    titleClassNames,
    label,
    inputType,
    inputProps,
    textareaProps,
    withCounter = false,
    endContent,
    containerClassName,
  } = props;

  const inputSharedProps: InputProps = {
    labelPlacement: "outside",
    variant: "faded",
    radius: "sm",
    errorMessage: undefined,
    classNames: {
      label: "opacity-60",
      helperWrapper: withCounter ? "!text-end" : "!hidden",
      ...classNames,
    },
    ...inputProps,
  };

  const textareaSharedProps: TextAreaProps = {
    labelPlacement: "outside",
    variant: "faded",
    radius: "sm",
    errorMessage: undefined,
    classNames: {
      label: "opacity-60",
      helperWrapper: withCounter ? "!text-end" : "!hidden",
      ...classNames,
    },
    ...textareaProps,
  };

  const getCounterDescription = (value: string) => {
    const maxLength =
      inputType === "input" ? inputProps?.maxLength : textareaProps?.maxLength;

    if (withCounter) {
      return `${value?.length || 0} / ${maxLength || 1000}`;
    }

    return undefined;
  };

  return (
    <div className={cn("flex flex-col gap-5", className)}>
      {withTitle && (
        <h3 className={cn("font-bold", titleClassNames)}>{label}</h3>
      )}

      <section className={cn("flex flex-col gap-5", containerClassName)}>
        <ArabicFields<T>
          {...props}
          inputSharedProps={inputSharedProps}
          textareaSharedProps={textareaSharedProps}
          getCounterDescription={getCounterDescription}
        />

        <EnglishFields<T>
          {...props}
          inputSharedProps={inputSharedProps}
          textareaSharedProps={textareaSharedProps}
          getCounterDescription={getCounterDescription}
        />

        <FieldDescription<T> {...props} />

        {endContent}
      </section>
    </div>
  );
}
