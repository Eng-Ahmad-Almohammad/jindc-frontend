"use client";

import { Card, CardBody, Input } from "@heroui/react";
import { DatasetColumnCellProps } from "@workspace/ui";
import React from "react";
import { Controller, FieldValues, Path } from "react-hook-form";

export function DatasetColumnCell<T extends FieldValues>({
  control,
  index,
  name,
  defaultValue,
}: DatasetColumnCellProps<T>) {
  return (
    <Card shadow="sm">
      <CardBody className="flex flex-col gap-2">
        <Controller
          control={control}
          name={`${name}.${index}.name` as Path<T>}
          defaultValue={defaultValue}
          render={({ field: { onChange, value } }) => (
            <Input
              value={value}
              onValueChange={onChange}
              readOnly
              disabled
              isDisabled
              variant="underlined"
              size="sm"
            />
          )}
        />

        <Controller
          control={control}
          name={`${name}.${index}.label` as Path<T>}
          defaultValue={defaultValue}
          render={({ field: { onChange, value } }) => (
            <Input
              value={value}
              onValueChange={onChange}
              size="sm"
              variant="bordered"
            />
          )}
        />
      </CardBody>
    </Card>
  );
}
