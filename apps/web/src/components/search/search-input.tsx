"use client";

import { Button, Input } from "@heroui/react";
import { PreservedKeys, WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import { Search } from "lucide-react";
import React, { useState } from "react";

import { SearchContentIdSelect } from "./search-content-id-select";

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
  const { locale, isRtl } = useI18n();
  const { push } = useCustomRouter();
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
      push({
        href: WebRoutes.SEARCH_PAGE,
        options: {
          params: {
            [PreservedKeys.SEARCH_TERM_QUERY]: query.trim(),
            [PreservedKeys.SEARCH_CATEGORY_QUERY]: "all",
          },
        },
      });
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
      startContent={<SearchContentIdSelect />}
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
        mainWrapper: "h-fit items-end",
        input: "text-sm h-fit md:text-base",
        innerWrapper: "h-8",
        inputWrapper: cn(
          "h-fit border-none  shadow-none bg-white overflow-hidden",
          "data-[hover=true]:bg-bg-gray-4 shadow-sm border border-gray-200",
          "!cursor-text p-0",
          className,
        ),
      }}
      variant="flat"
      dir={isRtl ? "rtl" : "ltr"}
    />
  );
}
