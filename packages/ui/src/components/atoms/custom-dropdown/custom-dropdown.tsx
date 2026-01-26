"use client";

import { SharedSelection, cn } from "@heroui/react";
import { Select, SelectItem, SelectProps } from "@heroui/react";
import { SelectOption } from "@workspace/types";
import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

type CustomDropdownProps<T extends FieldValues = FieldValues> = Omit<
  SelectProps,
  "children"
> & {
  control: Control<T>;
  name: Path<T>;
  options: SelectOption[];
  label: string;
  onValueChange?: (value: string) => void;
};

export function CustomDropdown<T extends FieldValues = FieldValues>({
  control,
  name,
  className,
  classNames,
  options,
  onValueChange,
  label,
  ...props
}: CustomDropdownProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange, value, ...field },
        fieldState: { invalid, error },
      }) => (
        <div className="flex flex-col ">
          <label htmlFor={name} className="font-bold text-sm pb-[8px]">
            {label}
          </label>
          <Select
            className={cn(className)}
            variant="faded"
            classNames={{ ...classNames }}
            selectedKeys={value ? [value] : []}
            isInvalid={invalid}
            errorMessage={error?.message}
            onSelectionChange={(keys: SharedSelection) => {
              const selectedValue = [...keys][0];
              if (selectedValue) {
                const valueString = String(selectedValue);
                onChange(valueString);
                onValueChange?.(valueString);
              } else {
                onChange("");
              }
            }}
            {...field}
            {...props}
          >
            {options?.map((option) => (
              <SelectItem key={option?.id}>{option?.label}</SelectItem>
            ))}
          </Select>
        </div>
      )}
    />
  );
}
