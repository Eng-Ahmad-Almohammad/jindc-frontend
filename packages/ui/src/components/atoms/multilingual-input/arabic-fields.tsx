"use client";

import { Input, Textarea } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { FieldsSharedProps, MultilingualInputProps } from "@workspace/ui";
import React from "react";
import { Controller } from "react-hook-form";

const ARABIC_ONLY_REGEX = /[A-Za-z]/g;

export function ArabicFields({
  control,
  nameAr,
  inputType,
  onChangeAr,
  defaultValueAr,
  isRequiredAr,
  getCounterDescription,
  inputSharedProps,
  textareaSharedProps,
}: MultilingualInputProps & FieldsSharedProps) {
  const { locale } = useI18n();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const arSharedProps: any = {
    defaultValue: defaultValueAr,
    placeholder: isRequiredAr
      ? locale?.common?.forms?.shared?.requiredField
      : locale?.common?.forms?.shared?.optionalFiled,
    label: locale?.common?.global?.lang.arabic,
    ...(inputType === "input" ? inputSharedProps : textareaSharedProps),
  };

  const handleArabicInputChange = (
    value: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onChange: (...event: any[]) => void,
  ): string => {
    // Block:
    // - English letters (A-Za-z)
    //
    // Allow:
    // - Arabic letters: \u0600-\u06FF
    // - Arabic digits: \u0660-\u0669
    // - Whitespace and special characters
    const arabicOnly = value.replace(ARABIC_ONLY_REGEX, "");

    onChange(arabicOnly);
    return arabicOnly;
  };

  return (
    <Controller
      control={control}
      name={nameAr}
      render={({
        field: { onChange: fieldOnChange, value: fieldValue, ...field },
        fieldState: { invalid },
      }) =>
        inputType === "input" ? (
          <Input
            type="text"
            isInvalid={invalid}
            value={fieldValue || ""}
            onValueChange={(inputValue) => {
              const effectiveValue = handleArabicInputChange(inputValue, fieldOnChange);
              if (effectiveValue !== (fieldValue || "")) {
                onChangeAr?.(effectiveValue);
              }
            }}
            description={getCounterDescription(fieldValue || "")}
            {...field}
            {...arSharedProps}
          />
        ) : (
          <Textarea
            isInvalid={invalid}
            isClearable={false}
            value={fieldValue || ""}
            onValueChange={(inputValue) => {
              const effectiveValue = handleArabicInputChange(inputValue, fieldOnChange);
              if (effectiveValue !== (fieldValue || "")) {
                onChangeAr?.(effectiveValue);
              }
            }}
            description={getCounterDescription(fieldValue || "")}
            {...field}
            {...arSharedProps}
          />
        )
      }
    />
  );
}
