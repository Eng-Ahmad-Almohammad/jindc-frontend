"use client";

import { Input, Textarea } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { FieldsSharedProps, MultilingualInputProps } from "@workspace/ui";
import React from "react";
import { Controller } from "react-hook-form";

export function EnglishFields({
  control,
  nameEn,
  inputType,
  onChangeEn,
  defaultValueEn,
  isRequiredEn,
  getCounterDescription,
  inputSharedProps,
  textareaSharedProps,
}: MultilingualInputProps & FieldsSharedProps) {
  const { locale } = useI18n();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const enSharedProps: any = {
    defaultValue: defaultValueEn,
    placeholder: isRequiredEn
      ? locale?.common?.forms?.shared?.requiredField
      : locale?.common?.forms?.shared?.optionalFiled,
    label: locale?.common?.global?.lang.english,
    ...(inputType === "input" ? inputSharedProps : textareaSharedProps),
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
    <Controller
      control={control}
      name={nameEn}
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
              handleEnglishInputChange(value, fieldOnChange);
              onChangeEn?.(value);
            }}
            dir="ltr"
            description={getCounterDescription(value || "")}
            {...field}
            {...enSharedProps}
          />
        ) : (
          <Textarea
            isInvalid={invalid}
            isClearable={false}
            value={value || ""}
            onValueChange={(value) => {
              handleEnglishInputChange(value, fieldOnChange);
              onChangeEn?.(value);
            }}
            dir="ltr"
            description={getCounterDescription(value || "")}
            {...field}
            {...enSharedProps}
          />
        )
      }
    />
  );
}
