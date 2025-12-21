"use client";

import { Button, Input } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export interface SearchInputProps {
  className?: string;
  onSearch?: (query: string) => void;
  placeholder?: string;
  searchButtonText?: string;
  defaultQuery?: string;
  disableNavigation?: boolean;
}

export function SearchInput({
  className,
  onSearch,
  placeholder,
  searchButtonText,
  defaultQuery,
  disableNavigation = false,
}: SearchInputProps) {
  const { locale, isRtl, lang } = useI18n();
  const router = useRouter();
  const [query, setQuery] = useState(defaultQuery || "");

  const searchTexts = locale?.common?.global?.search;
  const finalPlaceholder =
    placeholder || searchTexts?.placeholder || "Search...";
  const finalButtonText = searchButtonText || searchTexts?.button || "Search";

  const handleSearch = () => {
    // Call custom onSearch handler if provided
    onSearch?.(query);

    // Navigate to search page with query parameters (unless disabled)
    if (!disableNavigation && query.trim()) {
      const searchParams = new URLSearchParams({
        q: query.trim(),
      });

      router.push(`/${lang}/search?${searchParams.toString()}`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <Input
      type="text"
      value={query}
      onValueChange={setQuery}
      onKeyDown={handleKeyPress}
      placeholder={finalPlaceholder}
      radius="sm"
      size="sm"
      // startContent={
      //   showFilter && (
      //     <div className={cn("flex items-center", isRtl && "flex-row-reverse")}>
      //       <Select
      //         selectedKeys={new Set([currentFilter])}
      //         onSelectionChange={handleFilterChange}
      //         aria-label="Filter options"
      //         classNames={{
      //           base: "min-w-[80px]",
      //           trigger: cn(
      //             "h-full border-r border-gray-200 shadow-none bg-gray-10 rounded-none",
      //             "data-[hover=true]:bg-gray-50",
      //             "px-3",
      //             isRtl && "border-r-0 border-l",
      //           ),
      //           value: "text-sm md:text-base text-gray-600",
      //           popoverContent: "min-w-[200px]",
      //           listbox: "min-w-[200px]",
      //         }}
      //         radius="none"
      //         variant="flat"
      //         disallowEmptySelection
      //       >
      //         {validFilterOptions.map((option) => (
      //           <SelectItem key={option.value}>{option.label}</SelectItem>
      //         ))}
      //       </Select>
      //     </div>
      //   )
      // }
      endContent={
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
          <Search className="size-4" />
        </Button>
      }
      classNames={{
        base: "w-full h-fit",
        mainWrapper: "h-fit",
        input: "text-sm h-fit md:text-base",
        innerWrapper: "h-8",
        inputWrapper: cn(
          "h-fit border-none  shadow-none bg-white overflow-hidden",
          "data-[hover=true]:bg-bg-gray-4 shadow-sm  border border-gray-200",
          "!cursor-text",
          isRtl && "!pr-2 !pl-0",
          !isRtl && "!pl-2 !pr-0",
          className,
        ),
      }}
      variant="flat"
      dir={isRtl ? "rtl" : "ltr"}
    />
  );
}
