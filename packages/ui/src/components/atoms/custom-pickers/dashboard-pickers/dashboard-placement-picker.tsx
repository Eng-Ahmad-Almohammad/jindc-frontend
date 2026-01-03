"use client";

import { Input, Spinner } from "@heroui/react";
import { useGetAvailableSections } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { ContentCard, DashboardPlacementPickerProps, cn } from "@workspace/ui";
import { Search } from "lucide-react";
import React, { useEffect, useState } from "react";
import { FieldValues, Path, useController } from "react-hook-form";
import { useDebounce } from "use-debounce";

export function DashboardPlacementPicker<T extends FieldValues>({
  control,
  name,
  label,
  BASE_BACKEND_API,
  className = "",
  onChange,
  defaultValue,
  query,
}: DashboardPlacementPickerProps<T>) {
  const { locale } = useI18n();
  const [searchValue, setSearchValue] = useState(query || "");
  const [debouncedSearchValue] = useDebounce(searchValue, 700);

  const { data, isPending } = useGetAvailableSections({
    BASE_BACKEND_API,
    search: debouncedSearchValue,
  });

  const { empty } = locale.common.global;

  const {
    field: { onChange: fieldOnChange, value: fieldValue },
  } = useController({ control, name, defaultValue });

  useEffect(() => {
    onChange?.(null);
    fieldOnChange(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchValue]);

  return (
    <section className="w-full flex flex-col gap-5">
      <label htmlFor={name} className="font-medium w-full">
        {label}
      </label>

      <Input
        variant="bordered"
        size="sm"
        className="max-w-xs me-auto"
        radius="sm"
        startContent={<Search className="size-4" />}
        onValueChange={setSearchValue}
        value={searchValue}
      />

      <menu
        className={cn(
          "grid gap-4 md:grid-cols-3 lg:grid-cols-5 w-full",
          className,
        )}
      >
        {data?.data?.sections?.length === 0 && (
          <p className="text-center mx-auto my-10 col-span-full">
            {empty.placements}
          </p>
        )}

        {isPending && <Spinner color="primary" size="lg" />}

        {data?.data?.sections?.map((section) => {
          const isSelected = fieldValue === section?.id;

          return (
            <ContentCard
              key={section?.id}
              resource={section}
              resourceType="topic"
              isPressable
              onPress={() => {
                const newValue = isSelected ? null : section?.id;
                fieldOnChange(newValue);
                if (onChange) onChange(newValue as T[Path<T>] | null);
              }}
              className={cn(
                "border border-gray-200 transition-all duration-300 ease-out",
                isSelected && "bg-success-100 border-success-400",
              )}
            />
          );
        })}
      </menu>
    </section>
  );
}
