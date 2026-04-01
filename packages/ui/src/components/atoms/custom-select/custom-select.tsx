"use client";

import { SharedSelection, cn } from "@heroui/react";
import { Select, SelectItem, SelectProps } from "@heroui/react";
import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

type CustomSelectProps<T extends FieldValues = FieldValues> = Omit<
  SelectProps,
  "children" | "onChange"
> & {
  control: Control<T>;
  name: Path<T>;
  options: {
    id: string;
    label: string;
    [key: string]: unknown;
  }[];
  onChange?: (value: string) => void;
  renderItem?: (option: {
    id: string;
    label: string;
    [key: string]: unknown;
  }) => React.ReactNode;
  renderValue?: SelectProps["renderValue"];
};

export function CustomSelect<T extends FieldValues = FieldValues>({
  control,
  name,
  className,
  classNames,
  options,
  onChange,
  renderItem,
  renderValue,
  ...props
}: CustomSelectProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange: onChangeField, value, ...field } }) => (
        <Select
          className={cn(className)}
          classNames={{ label: "font-bold text-sm", ...classNames }}
          selectedKeys={[value]}
          labelPlacement="outside"
          onSelectionChange={(keys: SharedSelection) => {
            if ([...keys]?.length > 0) {
              onChangeField([...keys][0] as string);
              onChange?.([...keys][0] as string);
            }
          }}
          variant="flat"
          renderValue={renderValue}
          {...field}
          {...props}
        >
          {options?.map((option) => (
            <SelectItem key={option?.id}>
              {renderItem ? renderItem(option) : option?.label}
            </SelectItem>
          ))}
        </Select>
      )}
    />
  );
}
