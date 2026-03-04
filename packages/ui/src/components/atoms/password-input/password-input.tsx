"use client";

import { Input, InputProps } from "@heroui/react";
import { Button, cn } from "@heroui/react";
import { Eye, EyeOff } from "lucide-react";
import React, { useState } from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

type PasswordInputProps<T extends FieldValues> = Omit<
  InputProps,
  "value" | "onValueChange" | "onChange" | "type" | "endContent"
> & {
  control: Control<T>;
  name: Path<T>;
  onChange?: (value: string) => void;
  isRequired?: boolean;
  withCounter?: boolean;
};

const RequiredLabel = ({ label }: { label: string }) => (
  <span className="inline-flex items-center gap-1">
    <span>{label}</span>
    <span className="text-danger">*</span>
  </span>
);

/**
 * Password input with show/hide toggle. Same API as CustomInput; type is fixed to password/text.
 */
export function PasswordInput<T extends FieldValues>({
  control,
  name,
  onChange,
  description,
  className,
  classNames,
  label,
  withCounter = false,
  isRequired = true,
  ...props
}: PasswordInputProps<T>) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <div className={cn("flex flex-col gap-1", className)}>
          <Input
            {...field}
            {...props}
            type={isVisible ? "text" : "password"}
            labelPlacement="outside-top"
            variant="faded"
            radius="sm"
            isInvalid={fieldState.invalid}
            errorMessage={undefined}
            label={
              isRequired && typeof label === "string"
                ? RequiredLabel({ label })
                : label
            }
            classNames={{
              ...classNames,
              helperWrapper: withCounter && "!text-end",
            }}
            value={
              field.value !== undefined && field.value !== null
                ? field.value.toString()
                : ""
            }
            onValueChange={(value) => {
              field.onChange(value);
              onChange?.(value);
            }}
            endContent={
              <Button
                type="button"
                isIconOnly
                variant="light"
                size="sm"
                aria-label={isVisible ? "Hide password" : "Show password"}
                onPress={() => setIsVisible((prev) => !prev)}
                className="min-w-unit-8 w-8 h-8"
              >
                {isVisible ? (
                  <EyeOff className="size-4 text-default-500" />
                ) : (
                  <Eye className="size-4 text-default-500" />
                )}
              </Button>
            }
          />
          {(description || fieldState?.error?.message) && (
            <div className="flex justify-between w-full items-center text-xs px-2">
              <div>
                {fieldState?.error?.message && (
                  <span
                    className={cn(
                      "text-right text-danger",
                      classNames?.errorMessage,
                    )}
                  >
                    {fieldState?.error?.message}
                  </span>
                )}
              </div>
              <div>
                {description && (
                  <span className={cn("text-left", classNames?.description)}>
                    {description}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    />
  );
}
