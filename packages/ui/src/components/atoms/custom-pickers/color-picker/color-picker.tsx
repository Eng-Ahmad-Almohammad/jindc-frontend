"use client";

import { cn } from "@heroui/react";
import {
  ColorPicker,
  ColorPickerProps as EmperorColorPickerProps,
} from "@js-empire/emperor-ui";
import React from "react";
import { Control, Controller } from "react-hook-form";

type ColorPickerProps = EmperorColorPickerProps & {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any, any>;
  name: string;
  onChange?: (value: string) => void;
};

export function CustomColorPicker({
  control,
  name,
  className,
  classNames,
  onChange,
}: ColorPickerProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange: onChangeField, value: fieldValue },
        fieldState: { invalid, error },
      }) => (
        <ColorPicker
          inputType="free"
          value={fieldValue}
          onValueChange={(value) => {
            onChangeField(value);
            onChange?.(value);
          }}
          className={cn(className)}
          classNames={classNames}
          isInvalid={invalid}
          errorMessage={error?.message}
        />
      )}
    />
  );
}
