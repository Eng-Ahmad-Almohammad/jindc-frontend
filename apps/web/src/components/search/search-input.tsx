"use client";

import { SearchSuggestionsBox } from "@/components";
import { useSearchStore } from "@/stores";
import { Button, Input } from "@heroui/react";
import { PreservedKeys, WebRoutes, ZIndexLayer } from "@workspace/constants";
import { useCustomRouter, useSearchParamsHandler } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import { Search } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";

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
  const [searchTermState, setSearchTermState] = useState<string>(
    defaultQuery || "",
  );
  const [debouncedSearchTerm] = useDebounce(searchTermState, 700);
  const { appendQueryString } = useSearchParamsHandler();
  const { setIsSearchSuggestionsOpen } = useSearchStore();

  const searchTexts = locale?.common?.global?.search;
  const finalPlaceholder =
    placeholder || searchTexts?.placeholder || "Search...";
  const finalButtonText = searchButtonText || searchTexts?.button || "Search";

  useEffect(() => {
    appendQueryString({
      [PreservedKeys.SEARCH_TERM_QUERY]: debouncedSearchTerm ?? "",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchTerm]);

  const handleSearch = (newTerm?: string) => {
    // Call custom onSearch handler if provided
    onSearch?.(newTerm ?? searchTermState);

    // Navigate to search page with query parameters (unless disabled)
    if (!disableNavigation && (newTerm ?? searchTermState).trim()) {
      push({
        href: WebRoutes.SEARCH_PAGE,
        options: {
          params: {
            [PreservedKeys.SEARCH_TERM_QUERY]: (
              newTerm ?? searchTermState
            ).trim(),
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

  const handleInputClick = () => {
    setIsSearchSuggestionsOpen(true);
  };

  const handleSuggestionSelect = (suggestion: string) => {
    handleSearch(suggestion);
  };

  return (
    <Input
      type="text"
      value={searchTermState}
      onValueChange={setSearchTermState}
      onKeyDown={handleKeyPress}
      onClick={handleInputClick}
      placeholder={finalPlaceholder}
      radius="sm"
      size="sm"
      variant="flat"
      dir={isRtl ? "rtl" : "ltr"}
      startContent={
        <>
          <SearchContentIdSelect />
          <SearchSuggestionsBox onSelect={handleSuggestionSelect} />
        </>
      }
      endContent={
        <Button
          onPress={() => handleSearch()}
          variant="flat"
          isIconOnly
          className={cn("h-full min-w-fit px-4 rounded-lg flex p-3")}
          aria-label={finalButtonText}
        >
          <Search className="size-4" />
        </Button>
      }
      style={{ zIndex: ZIndexLayer.LAYER_3 }}
      classNames={{
        base: "relative w-full h-fit",
        mainWrapper: "h-fit items-end",
        input: "text-sm h-fit md:text-base",
        innerWrapper: "h-8",
        inputWrapper: cn(
          "h-fit border-none p-0 shadow-none !cursor-text",
          className,
        ),
      }}
    />
  );
}
