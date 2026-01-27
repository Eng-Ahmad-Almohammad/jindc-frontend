"use client";

import { Input, InputProps } from "@heroui/react";
import { Button, cn } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { copyToClipboard } from "@workspace/utils";
import { Copy } from "lucide-react";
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
  const { locale } = useI18n();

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
          endContent={
            <Button
              startContent={<Copy className="pointer-events-none size-4" />}
              isIconOnly
              type="button"
              radius="sm"
              variant="bordered"
              className="size-7 min-w-7 p-0!"
              onPress={() =>
                copyToClipboard(fieldValue, locale.toasts.COPIED_TO_CLIPBOARD)
              }
            />
          }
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
