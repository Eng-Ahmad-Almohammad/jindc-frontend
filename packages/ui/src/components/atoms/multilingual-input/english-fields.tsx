"use client";

import { Input, Textarea, cn } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { FieldsSharedProps, MultilingualInputProps } from "@workspace/ui";
import React from "react";
import { Controller, FieldValues, Path } from "react-hook-form";

const ENGLISH_ONLY_REGEX = /[\u0600-\u06FF]/g;

export function EnglishFields<T extends FieldValues = FieldValues>({
  control,
  nameEn,
  inputType,
  onChangeEn,
  defaultValueEn,
  isRequiredEn,
  inputPropsEn,
  textareaPropsEn,
  getCounterDescription,
  inputSharedProps,
  textareaSharedProps,
}: MultilingualInputProps<T> & FieldsSharedProps) {
  const { locale } = useI18n();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const enSharedProps: any = {
    defaultValue: defaultValueEn,
    placeholder: isRequiredEn
      ? locale?.common?.forms?.shared?.requiredField
      : locale?.common?.forms?.shared?.optionalFiled,
    label: locale?.common?.global?.lang.english,
    ...(inputType === "input" ? inputSharedProps : textareaSharedProps),
    ...(inputType === "input" ? inputPropsEn : textareaPropsEn),
  };

  const handleEnglishInputChange = (
    value: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onChange: (...event: any[]) => void,
  ): string => {
    // Block:
    // - Arabic letters: \u0600-\u06FF
    // - Arabic digits: \u0660-\u0669
    //
    // Allow:
    // - English letters (A-Za-z)
    // - English digits (0-9)
    // - Whitespace and special characters
    const englishOnly = value.replace(ENGLISH_ONLY_REGEX, "");

    onChange(englishOnly);
    return englishOnly;
  };

  return (
    <Controller
      control={control}
      name={nameEn as Path<T>}
      render={({
        field: { onChange: fieldOnChange, value: fieldValue, ...field },
        fieldState: { invalid, error },
      }) =>
        inputType === "input" ? (
          <Input
            type="text"
            isInvalid={invalid}
            errorMessage={error?.message}
            value={fieldValue || ""}
            onValueChange={(inputValue) => {
              const effectiveValue = handleEnglishInputChange(
                inputValue,
                fieldOnChange,
              );
              if (effectiveValue !== (fieldValue || "")) {
                onChangeEn?.(effectiveValue);
              }
            }}
            dir="ltr"
            description={getCounterDescription(fieldValue || "")}
            {...field}
            {...enSharedProps}
            classNames={{
              ...enSharedProps.classNames,
              helperWrapper: cn(
                enSharedProps.classNames?.helperWrapper,
                invalid ? "!flex" : undefined,
              ),
            }}
          />
        ) : (
          <Textarea
            isInvalid={invalid}
            isClearable={false}
            errorMessage={error?.message}
            value={fieldValue || ""}
            onValueChange={(inputValue) => {
              const effectiveValue = handleEnglishInputChange(
                inputValue,
                fieldOnChange,
              );
              if (effectiveValue !== (fieldValue || "")) {
                onChangeEn?.(effectiveValue);
              }
            }}
            dir="ltr"
            description={getCounterDescription(fieldValue || "")}
            {...field}
            {...enSharedProps}
            classNames={{
              ...enSharedProps.classNames,
              helperWrapper: cn(
                enSharedProps.classNames?.helperWrapper,
                invalid ? "!flex" : undefined,
              ),
            }}
          />
        )
      }
    />
  );
}
