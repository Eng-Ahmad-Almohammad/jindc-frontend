"use client";

import { Input, InputProps, cn } from "@heroui/react";
import React from "react";
import { Control, Controller } from "react-hook-form";

type ColorPickerProps = Omit<InputProps, "onChange"> & {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any, any>;
  name: string;
  onChange?: (value: string) => void;
};

export function ColorPicker({
  control,
  name,
  className,
  classNames,
  onChange,
  ...props
}: ColorPickerProps) {
  return (
    <Controller
      control={control}
      name={name}
      defaultValue={props?.defaultValue}
      render={({
        field: { onChange: onChangeField, value: fieldValue },
        fieldState: { invalid, error },
      }) => (
        <Input
          startContent={
            <input
              type="color"
              className="color-swatch"
              value={fieldValue}
              onChange={(e) => {
                onChangeField(e.target.value);
                onChange?.(e.target.value);
              }}
            />
          }
          labelPlacement="outside"
          variant="faded"
          className={cn(className)}
          isInvalid={invalid}
          errorMessage={error?.message || "The value is invalid!"}
          classNames={{ label: "font-bold", input: "h-12", ...classNames }}
          value={fieldValue}
          onChange={(e) => {
            onChangeField(e.target.value);
            onChange?.(e.target.value);
          }}
          {...props}
        />
      )}
    />
  );
}
