"use client";

import { SearchInput } from "@/components";
import { useGetSearch } from "@/hooks/queries/use-get-search";
import type { SearchResponse, SearchResult } from "@/types";
import {
  BreadcrumbItem,
  Breadcrumbs,
  Button,
  Card,
  CardBody,
  Spinner,
} from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import { Search as SearchIcon } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useMemo, useState } from "react";

// Map filter to provider
const getProviderFromFilter = (
  filterValue: string,
  filterOptions: Array<{ value: string; provider?: string }>,
): string | undefined => {
  const filter = filterOptions.find((f) => f.value === filterValue);
  return filter?.provider;
};

function SearchContent() {
  const { locale, lang } = useI18n();
  const { placeholder } = locale.common.global.search;
  const searchParams = useSearchParams();
  const router = useRouter();
  const {
    title,
    home,
    noResults,
    noResultsDescription,
    searchResultsFor,
    noResultsSuggestionDescription,
    loading,
  } = locale.common.global.search.searchPage;
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [selectedFilter, setSelectedFilter] = useState<string>(
    searchParams.get("filter") || "all",
  );

  const filterOptions = useMemo(
    () => [
      {
        value: "all",
        label: lang === "ar" ? "الكل" : "All",
        provider: undefined,
      },
      {
        value: "topics",
        label: lang === "ar" ? "المواضيع" : "Topics",
        provider: "content_nodes",
      },
      {
        value: "tables",
        label: lang === "ar" ? "الجداول" : "Tables",
        provider: "datasets",
      },
      {
        value: "dashboards",
        label: lang === "ar" ? "لوحات البيانات" : "Dashboards",
        provider: "dashboards",
      },
      {
        value: "services",
        label: lang === "ar" ? "الخدمات" : "Services",
        provider: undefined, // You may need to adjust this based on your API
      },
    ],
    [lang],
  );

  const searchParams_obj = useMemo(() => {
    const provider = getProviderFromFilter(selectedFilter, filterOptions);
    return {
      q: query,
      limit: 10,
      offset: 0,
      ...(provider && { providers: provider }),
    };
  }, [query, selectedFilter, filterOptions]);

  const { data, isLoading, isError } = useGetSearch(searchParams_obj);

  // Update state when URL params change
  useEffect(() => {
    setQuery(searchParams.get("q") || "");
    setSelectedFilter(searchParams.get("filter") || "all");
  }, [searchParams]);

  const handleSearch = (searchQuery: string) => {
    const trimmedQuery = searchQuery.trim();

    // Update URL params to trigger search
    const params = new URLSearchParams();
    if (trimmedQuery) {
      params.set("q", trimmedQuery);
    }

    // Use replace to update URL without adding to history
    const newUrl = params.toString()
      ? `/${lang}/search?${params.toString()}`
      : `/${lang}/search`;

    router.replace(newUrl);

    // Update local state
    setQuery(trimmedQuery);
  };

  // Handle both wrapped (payload) and direct response structures
  // The API may return SearchResponse directly or wrapped in payload
  const responseData: SearchResponse | undefined =
    data?.payload ??
    (data && "results" in data
      ? (data as unknown as SearchResponse)
      : undefined);
  // Filter results client-side based on selected filter (as fallback)
  const filteredResults = useMemo(() => {
    const allSearchResults: SearchResult[] = responseData?.results ?? [];

    if (selectedFilter === "all") {
      return allSearchResults;
    }
    const provider = getProviderFromFilter(selectedFilter, filterOptions);
    if (!provider) {
      return allSearchResults;
    }
    return allSearchResults.filter((result) => result.source === provider);
  }, [responseData, selectedFilter, filterOptions]);

  const searchResults: SearchResult[] = filteredResults;
  const resultCount = searchResults.length;
  const hasResults = resultCount > 0;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-8">
      {/* Breadcrumbs */}
      <Breadcrumbs className="mb-6" size="sm">
        <BreadcrumbItem
          onPress={() => router.push(`/${lang}`)}
          className="cursor-pointer hover:text-primary transition-colors"
        >
          {home}
        </BreadcrumbItem>
        <BreadcrumbItem className="text-gray-600">{title}</BreadcrumbItem>
      </Breadcrumbs>

      {/* Search Input */}
      <div className="mb-8">
        <SearchInput
          placeholder={placeholder}
          defaultQuery={query}
          onSearch={handleSearch}
          disableNavigation={true}
        />
      </div>

      {/* Content */}
      <div className="mt-8">
        {query ? (
          <>
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <SearchIcon className="size-5 text-gray-600" />
                <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
                  {searchResultsFor} &quot;{query}&quot;
                  {!isLoading && !isError && hasResults && (
                    <span className="ml-2">
                      ({resultCount} {lang === "ar" ? "نتيجة" : "result"}
                      {resultCount !== 1 && lang !== "ar" ? "s" : ""})
                    </span>
                  )}
                </h2>
              </div>

              {/* Filter Buttons */}
              {!isLoading && !isError && (
                <div className="flex flex-wrap gap-2">
                  {filterOptions.map((filter) => (
                    <Button
                      key={filter.value}
                      size="sm"
                      radius="sm"
                      variant={
                        selectedFilter === filter.value ? "solid" : "bordered"
                      }
                      color={
                        selectedFilter === filter.value ? "primary" : "default"
                      }
                      className={cn(
                        "min-w-fit",
                        selectedFilter === filter.value
                          ? "bg-primary text-white"
                          : "bg-white text-gray-700 border-gray-300",
                      )}
                      onPress={() => {
                        setSelectedFilter(filter.value);
                        // Update URL with filter
                        const params = new URLSearchParams();
                        if (query) {
                          params.set("q", query);
                        }
                        if (filter.value !== "all") {
                          params.set("filter", filter.value);
                        }
                        const newUrl = params.toString()
                          ? `/${lang}/search?${params.toString()}`
                          : `/${lang}/search`;
                        router.replace(newUrl);
                      }}
                    >
                      {filter.label}
                    </Button>
                  ))}
                </div>
              )}
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="flex flex-col items-center justify-center py-16">
                <Spinner size="lg" color="primary" className="mb-4" />
                <p className="text-gray-600 text-lg">{loading}</p>
              </div>
            )}

            {/* Error State */}
            {isError && (
              <Card className="bg-red-50 border-red-200">
                <CardBody className="flex flex-col items-center justify-center py-12">
                  <div className="text-red-600 text-5xl mb-4">⚠️</div>
                  <p className="text-red-700 font-semibold mb-2 text-lg">
                    {noResultsDescription}
                  </p>
                  <p className="text-red-600 text-sm text-center max-w-md">
                    {noResultsSuggestionDescription}
                  </p>
                </CardBody>
              </Card>
            )}

            {/* Results */}
            {!isLoading && !isError && (
              <>
                {hasResults ? (
                  <div className="space-y-4 md:space-y-6">
                    {searchResults.map((result) => {
                      const title =
                        lang === "ar" ? result.title_ar : result.title_en;
                      const description =
                        lang === "ar"
                          ? result.description_ar
                          : result.description_en;

                      // Map source to badge labels
                      const getSourceLabel = (source: string) => {
                        if (lang === "ar") {
                          switch (source) {
                            case "content_nodes":
                              return "موضوع";
                            case "datasets":
                              return "قسم";
                            case "dashboards":
                              return "لوحة";
                            default:
                              return source;
                          }
                        } else {
                          switch (source) {
                            case "content_nodes":
                              return "Topic";
                            case "datasets":
                              return "Section";
                            case "dashboards":
                              return "Dashboard";
                            default:
                              return source;
                          }
                        }
                      };

                      // Get type label for badge
                      const getTypeLabel = (type: string) => {
                        // You can customize this based on your type values
                        return type;
                      };

                      return (
                        <Card
                          key={`${result.source}-${result.id}`}
                          className={cn(
                            "border border-blue-200 bg-white",
                            "hover:shadow-md",
                            "transition-all duration-200 w-full",
                            "cursor-pointer",
                          )}
                          isPressable
                          shadow="none"
                          radius="lg"
                        >
                          <CardBody className="p-4 w-full md:p-5">
                            <div className={cn("flex items-start gap-4")}>
                              {/* Left side - Badges (First) */}
                              <div
                                className={cn(
                                  "flex flex-col gap-1.5 shrink-0",
                                  lang === "ar" ? "items-end" : "items-start",
                                )}
                              >
                                <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-green-100 text-green-700 border-0">
                                  {getSourceLabel(result.source)}
                                </span>
                                {result.type && (
                                  <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-green-100 text-green-700 border-0">
                                    {getTypeLabel(result.type)}
                                  </span>
                                )}
                              </div>

                              {/* Right side - Content (Title and Description) */}
                              <div className="flex-1 min-w-0">
                                {/* Title */}
                                <h3 className="text-lg md:text-xl text-right font-bold text-gray-800 mb-2">
                                  {title}
                                </h3>

                                {/* Description */}
                                {description && (
                                  <p className="text-gray-600 text-right text-sm md:text-base">
                                    {description}
                                  </p>
                                )}
                              </div>
                            </div>
                          </CardBody>
                        </Card>
                      );
                    })}
                  </div>
                ) : (
                  <Card className="bg-gray-50 border-gray-200">
                    <CardBody className="flex flex-col items-center justify-center py-16">
                      <SearchIcon className="size-16 text-gray-400 mb-4" />
                      <p className="text-gray-700 text-lg md:text-xl font-semibold mb-2">
                        {noResults} &quot;{query}&quot;
                      </p>
                      <p className="text-gray-500 text-sm md:text-base text-center max-w-md">
                        {noResultsSuggestionDescription}
                      </p>
                    </CardBody>
                  </Card>
                )}
              </>
            )}
          </>
        ) : (
          <Card className="bg-linear-to-br from-gray-50 to-gray-100 border-gray-200">
            <CardBody className="flex flex-col items-center justify-center py-16">
              <div className="bg-white rounded-full p-4 mb-6 shadow-md">
                <SearchIcon className="size-12 text-primary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
                {title}
              </h2>
              <p className="text-gray-600 text-center max-w-md text-base md:text-lg">
                Enter a search query to find what you&apos;re looking for.
              </p>
            </CardBody>
          </Card>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}
