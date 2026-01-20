"use client";

import { useGetSearchSuggestions } from "@/hooks";
import { useSearchStore } from "@/stores";
import { Listbox, ListboxItem, Spinner } from "@heroui/react";
import { PortalId, ZIndexLayer } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Portal, cn } from "@workspace/ui";
import { usePathname } from "next/navigation";
import React, { Fragment, useEffect } from "react";

const boxClassName =
  "absolute top-[110%] left-0 w-full bg-white dark:bg-gray-2 rounded-lg shadow-sm";

export function SearchSuggestionsBox({
  onSelect,
  onClear,
}: {
  onSelect?: (suggestion: string) => void;
  onClear?: () => void;
}) {
  const { data, isPending } = useGetSearchSuggestions({});
  const { isSearchSuggestionsOpen, setIsSearchSuggestionsOpen } =
    useSearchStore();
  const { locale } = useI18n();
  const pathname = usePathname();

  const { noResults } = locale.common.global.search.searchPage;
  const suggestions = data?.data?.completions ?? [];

  const hasSuggestions = suggestions?.length > 0;

  // Close suggestions box when navigating to any page
  useEffect(() => {
    setIsSearchSuggestionsOpen(false);
  }, [pathname, setIsSearchSuggestionsOpen]);

  const handleClose = () => {
    setIsSearchSuggestionsOpen(false);
    onClear?.();
  };

  const handleSelect = (suggestion: string) => {
    onSelect?.(suggestion);
    setIsSearchSuggestionsOpen(false);
  };

  const searchSuggestionsOverlay = (
    <Portal containerId={PortalId.SEARCH_SUGGESTIONS_BOX_OVERLAY}>
      <div
        onClick={handleClose}
        className="fixed top-0 left-0 w-screen h-screen cursor-pointer"
        style={{ zIndex: ZIndexLayer.LAYER_3 }}
      />
    </Portal>
  );

  if (!isSearchSuggestionsOpen) return null;

  if (isPending || !hasSuggestions)
    return (
      <div
        className={cn(
          boxClassName,
          "flex items-center justify-center min-h-40",
        )}
        style={{ zIndex: ZIndexLayer.LAYER_3 }}
      >
        {searchSuggestionsOverlay}
        {isPending && <Spinner className="m-auto" />}
        {!isPending && !hasSuggestions && noResults}
      </div>
    );

  return (
    <Fragment>
      {searchSuggestionsOverlay}

      <Listbox
        variant="flat"
        className={cn(boxClassName)}
        style={{ zIndex: ZIndexLayer.LAYER_3 }}
        onAction={(key) => {
          handleSelect(key as string);
        }}
      >
        {suggestions.map((suggestion) => (
          <ListboxItem key={suggestion}>{suggestion}</ListboxItem>
        ))}
      </Listbox>
    </Fragment>
  );
}
