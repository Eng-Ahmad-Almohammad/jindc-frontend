"use client";

import { Checkbox, CheckboxProps, cn } from "@heroui/react";
import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

type CustomCheckboxProps<T extends FieldValues> = CheckboxProps & {
  control: Control<T>;
  name: Path<T>;
  children: React.ReactNode;
  className?: string;
};

export function CustomCheckbox<T extends FieldValues>({
  control,
  name,
  children,
  className = "",
  ...props
}: CustomCheckboxProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { value, onChange, ...field },
        fieldState: { invalid },
      }) => (
        <Checkbox
          isInvalid={invalid}
          className={cn(
            "grid w-fit grid-cols-[auto_auto] gap-3 justify-start items-start",
            className,
          )}
          isSelected={value}
          onValueChange={onChange}
          {...field}
          {...props}
        >
          <p className="flex flex-col gap-2">
            <span>{children}</span>
          </p>
        </Checkbox>
      )}
    />
  );
}
