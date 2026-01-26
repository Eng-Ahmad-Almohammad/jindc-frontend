"use client";

import { SharedSelection, cn } from "@heroui/react";
import { Select, SelectItem, SelectProps } from "@heroui/react";
import React from "react";
import { Control, Controller } from "react-hook-form";

type CustomSelectProps = Omit<SelectProps, "children" | "onChange"> & {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any, any>;
  name: string;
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

export function CustomSelect({
  control,
  name,
  className,
  classNames,
  options,
  onChange,
  renderItem,
  renderValue,
  ...props
}: CustomSelectProps) {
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
