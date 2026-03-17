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
  label?: React.ReactNode;
  onValueChange?: (value: string) => void;
  emptyContent?: React.ReactNode;
};

export function CustomDropdown<T extends FieldValues = FieldValues>({
  control,
  name,
  className,
  classNames,
  options,
  onValueChange,
  label,
  emptyContent,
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
        <Select
          className={cn(className)}
          variant="faded"
          classNames={{ label: "text-sm pb-[8px]", ...classNames }}
          labelPlacement="outside-top"
          label={label}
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
          {options?.length > 0 ? (
            options?.map((option) => (
              <SelectItem key={option?.id}>{option?.label}</SelectItem>
            ))
          ) : (
            <SelectItem key="empty" isDisabled>
              {emptyContent}
            </SelectItem>
          )}
        </Select>
      )}
    />
  );
}
