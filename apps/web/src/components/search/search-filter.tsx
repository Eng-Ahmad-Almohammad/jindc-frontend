"use client";

import { SearchSuggestionsBox } from "@/components";
import { useGetSearchHelper } from "@/hooks";
import { useSearchStore } from "@/stores";
import { SearchCategory } from "@/types";
import { Button, Input, Tab, Tabs } from "@heroui/react";
import { PreservedKeys, ZIndexLayer } from "@workspace/constants";
import { useSearchParamsHandler } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { XIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";

import { SearchContentIdSelect } from "./search-content-id-select";

export function SearchFilter({ count }: { count?: number }) {
  const { locale } = useI18n();
  const { appendQueryString, removeSearchParam } = useSearchParamsHandler();
  const { searchTerm, searchCategory, searchCategories } = useGetSearchHelper();
  const { setIsSearchSuggestionsOpen, isSearchSuggestionsOpen } =
    useSearchStore();
  const [searchTermState, setSearchTermState] = useState<string | undefined>(
    searchTerm ?? "",
  );
  const [selectedSearchCategory, setSelectedSearchCategory] =
    useState<SearchCategory>((searchCategory as SearchCategory) ?? "all");

  const [debouncedSearchTerm] = useDebounce(searchTermState, 700);
  const [debouncedSelectedSearchCategory] = useDebounce(
    selectedSearchCategory,
    700,
  );

  const { searchResultsFor, resultCount } =
    locale.common.global.search.searchPage;
  const placeholder = locale?.common?.global?.search?.placeholder;

  useEffect(() => {
    if (!searchCategory) {
      appendQueryString({
        [PreservedKeys.SEARCH_CATEGORY_QUERY]: "all",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchCategory]);

  useEffect(() => {
    appendQueryString({
      [PreservedKeys.SEARCH_TERM_QUERY]: debouncedSearchTerm ?? "",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchTerm]);

  useEffect(() => {
    appendQueryString({
      [PreservedKeys.SEARCH_CATEGORY_QUERY]:
        debouncedSelectedSearchCategory ?? "",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSelectedSearchCategory]);

  const handleReset = () => {
    setSearchTermState(undefined);
    setSelectedSearchCategory("all");
    removeSearchParam(PreservedKeys.SEARCH_TERM_QUERY);
    removeSearchParam(PreservedKeys.SEARCH_CONTENT_ID_QUERY);
    appendQueryString({ [PreservedKeys.SEARCH_CATEGORY_QUERY]: "all" });
    setIsSearchSuggestionsOpen(false);
  };

  const handleInputClick = () => {
    setIsSearchSuggestionsOpen(true);
  };

  return (
    <div className="mb-6 flex flex-col gap-5">
      <Input
        value={searchTermState ?? ""}
        onValueChange={setSearchTermState}
        onClick={handleInputClick}
        variant="faded"
        labelPlacement="outside"
        label={`${searchResultsFor} "${searchTerm ?? ""}"`}
        description={resultCount.replace("NUMBER", count?.toString() ?? "0")}
        placeholder={placeholder}
        classNames={{
          base: "relative w-full md:w-92 md:w-[50vw]",
          label: "text-lg md:text-xl font-semibold text-gray-800 z-10",
          input: "w-full",
          description: "text-medium",
          inputWrapper: "p-1",
        }}
        style={{
          zIndex: isSearchSuggestionsOpen ? ZIndexLayer.LAYER_3 : undefined,
        }}
        startContent={
          <>
            <SearchSuggestionsBox
              onSelect={(suggestion) => {
                setSearchTermState(suggestion);
              }}
            />
            <SearchContentIdSelect />
          </>
        }
        endContent={
          <Button
            isIconOnly
            variant="flat"
            onPress={handleReset}
            size="sm"
            startContent={<XIcon className="size-4 text-gray-600" />}
            className="p-1 min-w-fit size-fit"
          />
        }
      />

      <Tabs
        variant="light"
        selectedKey={selectedSearchCategory}
        onSelectionChange={(key) =>
          setSelectedSearchCategory(key as SearchCategory)
        }
        classNames={{
          tabList: "flex-wrap",
        }}
      >
        {searchCategories.map((category) => (
          <Tab key={category.value} title={category.label} className="w-fit" />
        ))}
      </Tabs>
    </div>
  );
}
