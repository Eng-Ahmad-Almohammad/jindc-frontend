"use client";

import { Input, Spinner } from "@heroui/react";
import { useGetContent } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { DatasetFolderPickerProps, TopicCard, cn } from "@workspace/ui";
import { Search } from "lucide-react";
import React, { useState } from "react";
import { Controller, FieldValues, Path } from "react-hook-form";
import { useDebounce } from "use-debounce";

export function DatasetFolderPicker<T extends FieldValues>({
  control,
  name,
  label,
  BASE_BACKEND_API,
  className = "",
  onChange,
  defaultValue,
  query,
  providers,
  type,
}: DatasetFolderPickerProps<T>) {
  const { locale, lang } = useI18n();
  const [searchValue, setSearchValue] = useState(query || "");
  const [debouncedSearchValue] = useDebounce(searchValue, 700);

  const { data, isPending } = useGetContent({
    BASE_BACKEND_API,
    query: debouncedSearchValue,
    providers,
    type,
  });

  const { empty } = locale.common.global;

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

      <Controller
        control={control}
        name={name}
        defaultValue={defaultValue}
        render={({ field: { onChange: fieldOnChange, value: fieldValue } }) => (
          <menu
            className={cn(
              "grid gap-4 md:grid-cols-3 lg:grid-cols-5 w-full",
              className,
            )}
          >
            {data?.data?.results?.length === 0 && (
              <p className="text-center mx-auto my-10 col-span-full">
                {empty.folders}
              </p>
            )}

            {isPending && <Spinner color="primary" size="lg" />}

            {data?.data?.results?.map((folder) => {
              const isSelected = fieldValue === folder.id;

              return (
                <TopicCard
                  key={folder.id}
                  onPress={() => {
                    const newValue = isSelected ? null : folder.id;
                    fieldOnChange(newValue);
                    if (onChange) onChange(newValue as T[Path<T>] | null);
                  }}
                  isPressable
                  className={cn(
                    "border border-gray-200 transition-all duration-300 ease-out",
                    isSelected && "bg-success-100 border-success-400",
                  )}
                  title={
                    localize({
                      object: folder,
                      lang,
                      key: "title",
                    }) || undefined
                  }
                  description={
                    localize({
                      object: folder,
                      lang,
                      key: "description",
                    }) || undefined
                  }
                />
              );
            })}
          </menu>
        )}
      />
    </section>
  );
}
