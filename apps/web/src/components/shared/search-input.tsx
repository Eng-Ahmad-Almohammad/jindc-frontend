"use client";

import { Button, Input, Select, SelectItem } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import { Search } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";

export interface SearchInputProps {
  className?: string;
  onSearch?: (query: string, filter?: string) => void;
  placeholder?: string;
  searchButtonText?: string;
  filterOptions?: Array<{ value: string; label: string }>;
  defaultFilter?: string;
  showFilter?: boolean;
}

export function SearchInput({
  className,
  onSearch,
  placeholder,
  searchButtonText,
  filterOptions,
  defaultFilter,
  showFilter = filterOptions !== undefined,
}: SearchInputProps) {
  const { locale, isRtl } = useI18n();
  const [query, setQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<string>(() => {
    const initial = defaultFilter || "text";
    // If filterOptions exist, validate the initial value
    if (filterOptions && filterOptions.length > 0) {
      const exists = filterOptions.some((opt) => opt.value === initial);
      return exists ? initial : filterOptions[0]?.value || "text";
    }
    return initial;
  });

  const searchTexts = locale?.common?.global?.search;
  const finalPlaceholder =
    placeholder || searchTexts?.placeholder || "Search...";
  const finalButtonText = searchButtonText || searchTexts?.button || "Search";
  const defaultFilterLabel = searchTexts?.filter || "Text";

  // Ensure selectedFilter exists in filterOptions, or use default
  const validFilterOptions = useMemo(() => {
    return filterOptions && filterOptions.length > 0
      ? filterOptions
      : [{ value: "text", label: defaultFilterLabel }];
  }, [filterOptions, defaultFilterLabel]);

  // Ensure selectedFilter is always valid
  useEffect(() => {
    const isValid = validFilterOptions.some(
      (opt) => opt.value === selectedFilter,
    );
    if (!isValid) {
      setSelectedFilter(
        defaultFilter || validFilterOptions[0]?.value || "text",
      );
    }
  }, [validFilterOptions, defaultFilter, selectedFilter]);

  const currentFilter = validFilterOptions.some(
    (opt) => opt.value === selectedFilter,
  )
    ? selectedFilter
    : defaultFilter || validFilterOptions[0]?.value || "text";

  const handleSearch = () => {
    onSearch?.(query, selectedFilter);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleFilterChange = (keys: React.Key | Set<React.Key>) => {
    const keySet = keys instanceof Set ? keys : new Set([keys]);
    const selected = Array.from(keySet)[0] as string;
    setSelectedFilter(selected);
  };

  return (
    <>
      {/* Input Field with Search Icon */}
      <div className="w-full    ">
        <Input
          type="text"
          value={query}
          onValueChange={setQuery}
          onKeyDown={handleKeyPress}
          placeholder={finalPlaceholder}
          radius="sm"
          startContent={
            showFilter ? (
              <div
                className={cn("flex items-center", isRtl && "flex-row-reverse")}
              >
                {/* Filter Select */}
                <Select
                  selectedKeys={new Set([currentFilter])}
                  onSelectionChange={handleFilterChange}
                  aria-label="Filter options"
                  classNames={{
                    base: "min-w-[80px]",
                    trigger: cn(
                      "h-full border-r border-gray-200 shadow-none bg-gray-10 rounded-none",
                      "data-[hover=true]:bg-gray-50",
                      "px-3",
                      isRtl && "border-r-0 border-l",
                    ),
                    value: "text-sm md:text-base text-gray-600",
                    popoverContent: "min-w-[200px]",
                    listbox: "min-w-[200px]",
                  }}
                  radius="none"
                  variant="flat"
                  disallowEmptySelection
                >
                  {validFilterOptions.map((option) => (
                    <SelectItem key={option.value}>{option.label}</SelectItem>
                  ))}
                </Select>
              </div>
            ) : undefined
          }
          endContent={
            <>
              {/* Search Button */}
              <Button
                onPress={handleSearch}
                variant="light"
                isIconOnly
                className={cn(
                  "h-full rounded-none bg-gray-10",
                  "min-w-fit px-4",
                  "hover:bg-gray-50 border-l border-gray-200",
                  "flex  p-3",

                  isRtl && "order-1 border-l-0 border-r",
                )}
                aria-label={finalButtonText}
              >
                <Search className="w-5  " />
              </Button>
            </>
          }
          classNames={{
            base: "w-full",
            mainWrapper: "h-full",
            input: "text-sm md:text-base",
            inputWrapper: cn(
              "h-full border-none !px-0 shadow-none bg-white overflow-hidden",
              "data-[hover=true]:bg-bg-gray-4 shadow-sm  border border-gray-200",

              "!cursor-text",
              className,
            ),
          }}
          variant="flat"
          dir={isRtl ? "rtl" : "ltr"}
        />
      </div>
    </>
  );
}
