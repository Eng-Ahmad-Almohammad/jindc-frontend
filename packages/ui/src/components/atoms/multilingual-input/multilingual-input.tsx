"use client";

import { Input, InputProps, TextAreaProps, Textarea } from "@heroui/react";
import { Accordion, AccordionItem, cn } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { MultilingualInputProps } from "@workspace/ui";
import React from "react";
import { Controller } from "react-hook-form";

export function MultilingualInput({
  control,
  nameAr,
  nameEn,
  defaultValueAr,
  defaultValueEn,
  className,
  classNames,
  isRequiredAr = true,
  isRequiredEn = false,
  label,
  inputType,
  errorMessage,
  description,
  onChangeAr,
  onChangeEn,
  ...props
}: MultilingualInputProps) {
  const { locale } = useI18n();

  const inputSharedProps: InputProps = {
    labelPlacement: "outside",
    variant: "faded",
    radius: "sm",
    errorMessage,
    classNames: {
      label: "opacity-60",
      helperWrapper: "!hidden",
      errorMessage: "!hidden",
      ...classNames,
    },
  };

  const textareaSharedProps: TextAreaProps = {
    labelPlacement: "outside",
    variant: "faded",
    radius: "sm",
    errorMessage,
    classNames: {
      label: "opacity-60",
      helperWrapper: "!hidden",
      errorMessage: "!hidden",
      ...classNames,
    },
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
    // - English digits (0-9)
    //
    // Allow:
    // - Arabic letters: \u0600-\u06FF
    // - Arabic digits: \u0660-\u0669
    // - Whitespace and special characters
    const arabicOnly = value.replace(/[A-Za-z0-9]/g, "");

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

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <Accordion {...props}>
        <AccordionItem
          key="lang"
          title={
            <div className="flex flex-col gap-2 justify-start">
              <h3 className="font-bold">{label}</h3>

              {description && (
                <p className="text-xs opacity-70">{description}</p>
              )}
            </div>
          }
          classNames={{
            content: "flex flex-col gap-3",
            trigger: "cursor-pointer",
          }}
        >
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
                  {...field}
                  {...enSharedProps}
                />
              )
            }
          />
        </AccordionItem>
      </Accordion>
    </div>
  );
}
