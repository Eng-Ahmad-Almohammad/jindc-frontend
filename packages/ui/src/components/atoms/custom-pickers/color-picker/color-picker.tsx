"use client";

import { cn } from "@heroui/react";
import type { ColorPickerProps as EmperorColorPickerProps } from "@js-empire/emperor-ui";
import React, { type ComponentType, useEffect, useState } from "react";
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
  const [ColorPicker, setColorPicker] =
    useState<ComponentType<EmperorColorPickerProps> | null>(null);

  useEffect(() => {
    import("@js-empire/emperor-ui").then((mod) => {
      setColorPicker(() => mod.ColorPicker);
    });
  }, []);

  if (!ColorPicker) return null;

  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange: onChangeField, value: fieldValue },
        fieldState: { invalid, error },
      }) => {
        const { presets: basePresets = [], ...restProps } = props;
        const presetsWithValue =
          inputType === "preset" && fieldValue
            ? Array.from(new Set([...basePresets, fieldValue]))
            : basePresets;

        return (
          <ColorPicker
            inputType={inputType}
            value={fieldValue}
            onChange={(value: string) => {
              onChangeField(value);
              onChange?.(value);
            }}
            presets={presetsWithValue}
            className={cn(className)}
            classNames={{
              ...classNames,
            }}
            endContent={null}
            isInvalid={invalid}
            errorMessage={error?.message}
            {...restProps}
          />
        );
      }}
    />
  );
}
