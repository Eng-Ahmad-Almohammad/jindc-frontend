"use client";

import { useGetSearchSuggestions } from "@/hooks";
import { useSearchStore } from "@/stores";
import { Listbox, ListboxItem, Spinner } from "@heroui/react";
import { PortalId } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Portal, cn } from "@workspace/ui";
import React, { Fragment } from "react";

const boxClassName =
  "absolute top-[110%] left-0 w-full z-60 bg-white rounded-lg shadow-sm";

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

  const { noResults } = locale.common.global.search.searchPage;
  const suggestions = data?.data?.completions ?? [];

  const hasSuggestions = suggestions?.length > 0;

  const searchSuggestionsOverlay = (
    <Portal containerId={PortalId.SEARCH_SUGGESTIONS_BOX_OVERLAY}>
      <div
        onClick={() => {
          setIsSearchSuggestionsOpen(false);
          onClear?.();
        }}
        className="fixed z-50 top-0 left-0 w-screen h-screen cursor-pointer"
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
        className={cn(boxClassName)}
        onAction={(key) => {
          onSelect?.(key as string);
        }}
      >
        {suggestions.map((suggestion) => (
          <ListboxItem key={suggestion}>{suggestion}</ListboxItem>
        ))}
      </Listbox>
    </Fragment>
  );
}
