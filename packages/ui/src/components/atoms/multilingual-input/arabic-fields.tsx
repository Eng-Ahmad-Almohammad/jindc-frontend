"use client";

import { Input, Textarea, cn } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { FieldsSharedProps, MultilingualInputProps } from "@workspace/ui";
import React from "react";
import { Controller, FieldValues, Path } from "react-hook-form";

const ARABIC_ONLY_REGEX = /[A-Za-z]/g;

export function ArabicFields<T extends FieldValues = FieldValues>({
  control,
  nameAr,
  inputType,
  onChangeAr,
  defaultValueAr,
  isRequiredAr,
  inputPropsAr,
  textareaPropsAr,
  getCounterDescription,
  inputSharedProps,
  textareaSharedProps,
}: MultilingualInputProps<T> & FieldsSharedProps) {
  const { locale } = useI18n();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const arSharedProps: any = {
    defaultValue: defaultValueAr,
    placeholder: isRequiredAr
      ? locale?.common?.forms?.shared?.requiredField
      : locale?.common?.forms?.shared?.optionalFiled,
    label: locale?.common?.global?.lang.arabic,
    ...(inputType === "input" ? inputSharedProps : textareaSharedProps),
    ...(inputType === "input" ? inputPropsAr : textareaPropsAr),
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
      name={nameAr as Path<T>}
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
              const effectiveValue = handleArabicInputChange(
                inputValue,
                fieldOnChange,
              );
              if (effectiveValue !== (fieldValue || "")) {
                onChangeAr?.(effectiveValue);
              }
            }}
            description={getCounterDescription(fieldValue || "")}
            {...field}
            {...arSharedProps}
            classNames={{
              ...arSharedProps.classNames,
              helperWrapper: cn(
                arSharedProps.classNames?.helperWrapper,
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
              const effectiveValue = handleArabicInputChange(
                inputValue,
                fieldOnChange,
              );
              if (effectiveValue !== (fieldValue || "")) {
                onChangeAr?.(effectiveValue);
              }
            }}
            description={getCounterDescription(fieldValue || "")}
            {...field}
            {...arSharedProps}
            classNames={{
              ...arSharedProps.classNames,
              helperWrapper: cn(
                arSharedProps.classNames?.helperWrapper,
                invalid ? "!flex" : undefined,
              ),
            }}
          />
        )
      }
    />
  );
}
