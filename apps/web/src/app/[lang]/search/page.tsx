"use client";

import { SearchInput } from "@/components";
import { useGetSearch } from "@/hooks/queries/use-get-search";
import type { SearchResultParent } from "@/types";
import { BreadcrumbItem, Breadcrumbs } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useMemo, useState } from "react";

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

  const searchParams_obj = useMemo(
    () => ({
      q: query,
      limit: 10,
      offset: 0,
    }),
    [query],
  );

  const { data, isLoading, isError } = useGetSearch(searchParams_obj);
  console.log(data);
  // Update state when URL params change
  useEffect(() => {
    setQuery(searchParams.get("q") || "");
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

  const searchResults = data?.payload?.results ?? [];
  const resultCount = data?.payload?.count ?? 0;
  const hasResults = resultCount > 0 && searchResults.length > 0;

  const renderBreadcrumbs = (parent: SearchResultParent | null): string => {
    if (!parent) return "";
    const title = lang === "ar" ? parent.title_ar : parent.title_en;
    const parentPath = renderBreadcrumbs(parent.parent);
    return parentPath ? `${parentPath} > ${title}` : title;
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-4 md:p-6">
      <Breadcrumbs className="mb-4">
        <BreadcrumbItem onPress={() => router.push(`/${lang}`)}>
          {home}
        </BreadcrumbItem>
        <BreadcrumbItem>{title}</BreadcrumbItem>
      </Breadcrumbs>

      <div className="mb-6">
        <SearchInput
          placeholder={placeholder}
          defaultQuery={query}
          onSearch={handleSearch}
          disableNavigation={true}
        />
      </div>

      <div className="mt-8">
        {query ? (
          <>
            <h2 className="text-2xl font-bold mb-4">
              {`${searchResultsFor} `}
              &quot;{query}&quot;
            </h2>

            {isLoading && (
              <div className="flex items-center justify-center py-8">
                <p className="text-gray-600">{loading}</p>
              </div>
            )}

            {isError && (
              <div className="flex flex-col items-center justify-center py-8">
                <p className="text-red-600 mb-2">{noResultsDescription}</p>
                <p className="text-gray-600 text-sm">{noResultsDescription}</p>
              </div>
            )}

            {!isLoading && !isError && (
              <>
                {hasResults ? (
                  <>
                    <p className="text-gray-600 mb-4">
                      Found {resultCount} result{resultCount !== 1 ? "s" : ""}
                    </p>
                    <div className="space-y-4">
                      {searchResults.map((result) => {
                        const title =
                          lang === "ar" ? result.title_ar : result.title_en;
                        const description =
                          lang === "ar"
                            ? result.description_ar
                            : result.description_en;
                        const breadcrumbs = renderBreadcrumbs(result.parent);

                        return (
                          <div
                            key={`${result.source}-${result.id}`}
                            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <h3 className="text-lg font-semibold">
                                    {title}
                                  </h3>
                                  <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                                    {result.source}
                                  </span>
                                  <span className="text-xs px-2 py-1 bg-blue-100 rounded-full text-blue-600">
                                    {result.type}
                                  </span>
                                </div>
                                {description && (
                                  <p className="text-gray-600 mb-2">
                                    {description}
                                  </p>
                                )}
                                {breadcrumbs && (
                                  <div className="mt-2">{breadcrumbs}</div>
                                )}
                                {result.rank !== null && (
                                  <p className="text-xs text-gray-400 mt-2">
                                    Relevance: {result.rank.toFixed(4)}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12">
                    <p className="text-gray-600 text-lg mb-2">
                      {noResults}
                      &quot;{query}&quot;
                    </p>
                    <p className="text-gray-500 text-sm">
                      {noResultsSuggestionDescription}
                    </p>
                  </div>
                )}
              </>
            )}
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-4">Search</h2>
            <p className="text-gray-600">
              Enter a search query to find what you&apos;re looking for.
            </p>
          </>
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
