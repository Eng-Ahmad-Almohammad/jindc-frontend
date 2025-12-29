import type { SearchParams, SearchResponse, SearchResult } from "@/types";
import { CustomResponse } from "@workspace/api";
import { Lang, Locale, localize, useI18n } from "@workspace/i18n";
import { useMemo } from "react";

export type FilterOption = {
  value: string;
  label: string;
  provider?: string;
};

/**
 * Map filter value to provider
 */
export const getProviderFromFilter = (
  filterValue: string,
  filterOptions: FilterOption[],
): string | undefined => {
  const filter = filterOptions.find((f) => f.value === filterValue);
  return filter?.provider;
};

/**
 * Get filter options based on locale
 */
export const getFilterOptions = (
  locale: Locale["common"]["global"]["search"]["searchPage"],
): FilterOption[] => {
  return [
    {
      value: "all",
      label: locale.filters.all,
      provider: undefined,
    },
    {
      value: "topics",
      label: locale.filters.topics,
      provider: "content_nodes",
    },
    {
      value: "datasets",
      label: locale.filters.tables,
      provider: "datasets",
    },
    {
      value: "dashboards",
      label: locale.filters.dashboards,
      provider: "dashboards",
    },
    {
      value: "services",
      label: locale.filters.services,
      provider: undefined,
    },
  ];
};

/**
 * Map source to badge label based on locale
 */
export const getSourceLabel = (
  source: string,
  locale: Locale["common"]["global"]["search"]["searchPage"],
): string => {
  return (
    locale.sourceLabels[source as keyof typeof locale.sourceLabels] || source
  );
};

/**
 * Get type label for badge
 */
export const getTypeLabel = (type: string): string => {
  // You can customize this based on your type values
  return type;
};

/**
 * Filter search results based on selected filter
 */
export const filterSearchResults = (
  allSearchResults: SearchResult[],
  selectedFilter: string,
  filterOptions: FilterOption[],
): SearchResult[] => {
  if (selectedFilter === "all") {
    return allSearchResults;
  }
  const provider = getProviderFromFilter(selectedFilter, filterOptions);
  if (!provider) {
    return allSearchResults;
  }
  return allSearchResults.filter((result) => result.source === provider);
};

/**
 * Extract response data from API response (handles both wrapped and direct responses)
 */
export const extractResponseData = (
  data: CustomResponse<SearchResponse> | SearchResponse | undefined,
): SearchResponse | undefined => {
  if (!data) {
    return undefined;
  }

  // Check if it's a CustomResponse (has data property)
  if ("data" in data) {
    return (data?.data as SearchResponse) ?? undefined;
  }

  // Otherwise, it's a direct SearchResponse (has results property)
  if ("results" in data) {
    return data as SearchResponse;
  }

  return undefined;
};

/**
 * Build search params object for API call
 */
export const buildSearchParams = (
  query: string,
  selectedFilter: string,
  filterOptions: FilterOption[],
  limit: number = 10,
  offset: number = 0,
): SearchParams => {
  const provider = getProviderFromFilter(selectedFilter, filterOptions);
  return {
    q: query,
    limit,
    offset,
    ...(provider && { providers: provider }),
  };
};

/**
 * Build search URL with query and filter parameters
 */
export const buildSearchUrl = (
  lang: string,
  query: string,
  filter?: string,
): string => {
  const params = new URLSearchParams();
  if (query) {
    params.set("q", query);
  }
  if (filter && filter !== "all") {
    params.set("filter", filter);
  }
  return params.toString()
    ? `/${lang}/search?${params.toString()}`
    : `/${lang}/search`;
};

/**
 * Format result count text based on locale and language
 */
export const formatResultCount = (
  count: number,
  locale: Locale["common"]["global"]["search"]["searchPage"],
  lang: Lang,
): string => {
  if (lang === "ar") {
    // Arabic format: always use singular form
    return `(${count} ${locale.resultCount.singular})`;
  }
  // English format: use singular for 1, plural otherwise
  const word =
    count === 1 ? locale.resultCount.singular : locale.resultCount.plural;
  return `(${count} ${word})`;
};

/**
 * Get result title based on language using localize
 */
export const getResultTitle = (result: SearchResult, lang: string): string => {
  return (
    localize({
      object: result,
      lang: lang as Lang,
      key: "title",
    }) || ""
  );
};

/**
 * Get result description based on language using localize
 */
export const getResultDescription = (
  result: SearchResult,
  lang: string,
): string | undefined => {
  const description = localize({
    object: result,
    lang: lang as Lang,
    key: "description",
  });
  return description || undefined;
};

/**
 * Handle filter change - returns URL and filter value
 */
export const handleFilterChange = (
  filterValue: string,
  query: string,
  lang: string,
): { url: string; filter: string } => {
  const url = buildSearchUrl(lang, query, filterValue);
  return { url, filter: filterValue };
};

/**
 * Handle search query - returns URL
 */
export const handleSearchQuery = (
  searchQuery: string,
  lang: string,
  currentFilter?: string,
): string => {
  const trimmedQuery = searchQuery.trim();
  return buildSearchUrl(lang, trimmedQuery, currentFilter);
};

/**
 * Main hook for search content helpers
 */
export function useSearchContentHelper() {
  const { locale, lang } = useI18n();
  const searchPageLocale = locale.common.global.search.searchPage;

  const filterOptions = useMemo(
    () => getFilterOptions(searchPageLocale),
    [searchPageLocale],
  );

  return {
    filterOptions,
    getProviderFromFilter: (filterValue: string) =>
      getProviderFromFilter(filterValue, filterOptions),
    getSourceLabel: (source: string) =>
      getSourceLabel(source, searchPageLocale),
    getTypeLabel,
    filterSearchResults: (
      allSearchResults: SearchResult[],
      selectedFilter: string,
    ) => filterSearchResults(allSearchResults, selectedFilter, filterOptions),
    extractResponseData,
    buildSearchParams: (query: string, selectedFilter: string) =>
      buildSearchParams(query, selectedFilter, filterOptions),
    formatResultCount: (count: number) =>
      formatResultCount(count, searchPageLocale, lang),
    getResultTitle: (result: SearchResult) => getResultTitle(result, lang),
    getResultDescription: (result: SearchResult) =>
      getResultDescription(result, lang),
    handleFilterChange: (filterValue: string, query: string) =>
      handleFilterChange(filterValue, query, lang),
    handleSearchQuery: (searchQuery: string, currentFilter?: string) =>
      handleSearchQuery(searchQuery, lang, currentFilter),
  };
}
