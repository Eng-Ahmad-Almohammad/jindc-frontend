"use client";

import { Input, InputProps, TextAreaProps, Textarea } from "@heroui/react";
import { Accordion, AccordionItem, cn } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { MultilingualInputProps } from "@workspace/ui";
import React, { useMemo } from "react";
import { Controller, useFormState } from "react-hook-form";

export function MultilingualInput({
  withTitle = true,
  control,
  nameAr,
  nameEn,
  defaultValueAr,
  defaultValueEn,
  className,
  classNames,
  titleClassNames,
  isRequiredAr = true,
  isRequiredEn = false,
  label,
  inputType,
  errorMessage,
  description,
  inputProps,
  textareaProps,
  withCounter = false,
  onChangeAr,
  onChangeEn,
  endContent,
  withAccordion = true,
  containerClassName,
  ...props
}: MultilingualInputProps) {
  const { locale } = useI18n();
  const formState = useFormState({ control });
  const errorAr = formState.errors[nameAr]?.message as string | undefined;
  const errorEn = formState.errors[nameEn]?.message as string | undefined;
  const displayError = errorMessage || errorAr || errorEn || undefined;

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

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const arSharedProps: any = {
    defaultValue: defaultValueAr,
    placeholder: isRequiredAr
      ? locale?.common?.forms?.shared?.requiredField
      : locale?.common?.forms?.shared?.optionalFiled,
    label: locale?.common?.global?.lang.arabic,
    ...(inputType === "input" ? inputSharedProps : textareaSharedProps),
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const enSharedProps: any = {
    defaultValue: defaultValueEn,
    placeholder: isRequiredEn
      ? locale?.common?.forms?.shared?.requiredField
      : locale?.common?.forms?.shared?.optionalFiled,
    label: locale?.common?.global?.lang.english,
    ...(inputType === "input" ? inputSharedProps : textareaSharedProps),
  };

  const handleArabicInputChange = (
    value: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onChange: (...event: any[]) => void,
  ) => {
    // Block:
    // - English letters (A-Za-z)
    //
    // Allow:
    // - Arabic letters: \u0600-\u06FF
    // - Arabic digits: \u0660-\u0669
    // - Whitespace and special characters
    const arabicOnly = value.replace(/[A-Za-z]/g, "");

    onChange(arabicOnly);
  };

  const handleEnglishInputChange = (
    value: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onChange: (...event: any[]) => void,
  ) => {
    // Block:
    // - Arabic letters: \u0600-\u06FF
    // - Arabic digits: \u0660-\u0669
    //
    // Allow:
    // - English letters (A-Za-z)
    // - English digits (0-9)
    // - Whitespace and special characters
    const englishOnly = value.replace(/[\u0600-\u06FF]/g, "");

    onChange(englishOnly);
  };

  const getCounterDescription = (value: string) => {
    const maxLength =
      inputType === "input" ? inputProps?.maxLength : textareaProps?.maxLength;

    if (withCounter) {
      return `${value?.length || 0} / ${maxLength || 1000}`;
    }

    return undefined;
  };

  const titleElement = useMemo(
    () => (
      <div className="flex flex-col gap-2 justify-start">
        <h3 className={cn("font-bold", titleClassNames)}>{label}</h3>
      </div>
    ),
    [label, titleClassNames],
  );

  const errorMessageClassName =
    classNames && "errorMessage" in classNames
      ? classNames.errorMessage
      : undefined;

  const descriptionClassName =
    classNames && "description" in classNames
      ? classNames.description
      : undefined;

  const accordionContent = (
    <section className={cn("flex flex-col gap-5", containerClassName)}>
      <Controller
        control={control}
        name={nameAr}
        render={({
          field: { onChange: fieldOnChange, ...field },
          fieldState: { invalid },
        }) =>
          inputType === "input" ? (
            <Input
              type="text"
              isInvalid={invalid}
              onValueChange={(value) => {
                handleArabicInputChange(value, fieldOnChange);
                onChangeAr?.(value);
              }}
              description={getCounterDescription(field?.value as string)}
              {...field}
              {...arSharedProps}
            />
          ) : (
            <Textarea
              isInvalid={invalid}
              isClearable={false}
              onValueChange={(value) => {
                handleArabicInputChange(value, fieldOnChange);
                onChangeAr?.(value);
              }}
              description={getCounterDescription(field?.value as string)}
              {...field}
              {...arSharedProps}
            />
          )
        }
      />

      <Controller
        control={control}
        name={nameEn}
        render={({
          field: { onChange: fieldOnChange, ...field },
          fieldState: { invalid },
        }) =>
          inputType === "input" ? (
            <Input
              type="text"
              isInvalid={invalid}
              onValueChange={(value) => {
                handleEnglishInputChange(value, fieldOnChange);
                onChangeEn?.(value);
              }}
              dir="ltr"
              description={getCounterDescription(field?.value as string)}
              {...field}
              {...enSharedProps}
            />
          ) : (
            <Textarea
              isInvalid={invalid}
              isClearable={false}
              onValueChange={(value) => {
                handleEnglishInputChange(value, fieldOnChange);
                onChangeEn?.(value);
              }}
              dir="ltr"
              description={getCounterDescription(field?.value as string)}
              {...field}
              {...enSharedProps}
            />
          )
        }
      />

      <div
        className="flex justify-between w-full items-center text-xs px-2 min-h-5"
        aria-live="polite"
      >
        <div>
          {displayError && (
            <span
              className={cn("text-left text-danger", errorMessageClassName)}
            >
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

      {endContent}
    </section>
  );

  if (!withAccordion) {
    return (
      <div className={cn("flex flex-col gap-5", className)}>
        {withTitle && titleElement}
        {accordionContent}
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <Accordion {...props}>
        <AccordionItem
          key="lang"
          title={titleElement}
          classNames={{
            content: "flex flex-col gap-3",
            trigger: "cursor-pointer",
          }}
        >
          {accordionContent}
        </AccordionItem>
      </Accordion>
    </div>
  );
}
