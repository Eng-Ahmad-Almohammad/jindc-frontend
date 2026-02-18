"use client";

import { cn } from "@heroui/react";
import {
  ColorPicker,
  ColorPickerProps as EmperorColorPickerProps,
} from "@js-empire/emperor-ui";
import React from "react";
import { Control, Controller } from "react-hook-form";

type ColorPickerProps = Omit<EmperorColorPickerProps, "inputType"> & {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any, any>;
  name: string;
  onChange?: (value: string) => void;
  inputType?: EmperorColorPickerProps["inputType"];
};

export function CustomColorPicker({
  control,
  name,
  className,
  classNames,
  onChange,
  inputType = "free",
  ...props
}: ColorPickerProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange: onChangeField, value: fieldValue },
        fieldState: { invalid, error },
      }) => {
        const normalizedValue = typeof fieldValue === "string" ? fieldValue : "";

        return (
          <ColorPicker
            inputType={inputType}
            value={normalizedValue}
            selectedKeys={
              inputType === "preset" && normalizedValue
                ? [normalizedValue]
                : undefined
            }
            onSelectionChange={(value) => {
              onChangeField([...value][0] as string);
              onChange?.([...value][0] as string);
            }}
            onValueChange={(value) => {
              onChangeField(value);
              onChange?.(value);
            }}
            className={cn(className)}
            classNames={{
              ...classNames,
            }}
            endContent={null}
            isInvalid={invalid}
            errorMessage={error?.message}
            {...props}
          />
        );
      }}
    />
  );
}
