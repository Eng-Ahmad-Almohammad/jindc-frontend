"use client";

import { Input, Textarea } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { FieldsSharedProps, MultilingualInputProps } from "@workspace/ui";
import React from "react";
import { Controller } from "react-hook-form";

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

  return (
    <Controller
      control={control}
      name={nameAr}
      render={({
        field: { onChange: fieldOnChange, value, ...field },
        fieldState: { invalid },
      }) =>
        inputType === "input" ? (
          <Input
            type="text"
            isInvalid={invalid}
            value={value || ""}
            onValueChange={(value) => {
              handleArabicInputChange(value, fieldOnChange);
              onChangeAr?.(value);
            }}
            description={getCounterDescription(value || "")}
            {...field}
            {...arSharedProps}
          />
        ) : (
          <Textarea
            isInvalid={invalid}
            isClearable={false}
            value={value || ""}
            onValueChange={(value) => {
              handleArabicInputChange(value, fieldOnChange);
              onChangeAr?.(value);
            }}
            description={getCounterDescription(value || "")}
            {...field}
            {...arSharedProps}
          />
        )
      }
    />
  );
}
