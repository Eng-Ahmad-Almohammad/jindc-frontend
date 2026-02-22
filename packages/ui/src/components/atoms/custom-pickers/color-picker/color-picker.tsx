"use client";

import { cn } from "@heroui/react";
import {
  ColorPicker,
  ColorPickerProps as EmperorColorPickerProps,
} from "@js-empire/emperor-ui";
import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

type ColorPickerProps<T extends FieldValues> = Omit<
  EmperorColorPickerProps,
  "inputType"
> & {
  control: Control<T>;
  name: Path<T>;
  onChange?: (value: string) => void;
  inputType?: EmperorColorPickerProps["inputType"];
};

export function CustomColorPicker<T extends FieldValues>({
  control,
  name,
  className,
  classNames,
  onChange,
  inputType = "free",
  ...props
}: ColorPickerProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange: onChangeField, value: fieldValue },
        fieldState: { invalid, error },
      }) => {
        return (
          <ColorPicker
            inputType={inputType}
            value={fieldValue}
            onChange={(value) => {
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
