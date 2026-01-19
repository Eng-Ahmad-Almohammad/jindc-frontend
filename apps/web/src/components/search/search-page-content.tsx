"use client";

import {
  EmptySearch,
  LandingHero,
  SearchFilter,
  SearchResultCard,
} from "@/components";
import { useGetSearchHelper } from "@/hooks";
import { useGetSearchResults } from "@/hooks";
import { Pagination } from "@heroui/react";
import { WebRoutes, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import React, { useState } from "react";

export function SearchPageContent() {
  const { locale } = useI18n();
  const { searchTerm } = useGetSearchHelper();
  const [page, setPage] = useState(1);

  const { data, isLoading } = useGetSearchResults({
    page,
  });

  const count = data?.data?.count ?? 0;
  const totalPages = Math.ceil(count / paginationLimit.search);

  const { title, home } = locale.common.global.search.searchPage;

  const searchResults = data?.data?.results ?? [];
  const isEmpty = !searchResults || searchResults?.length === 0;

  const crumbs = [
    { route: WebRoutes.HOME_PAGE, title: home },
    {
      route: WebRoutes.SEARCH_PAGE,
      title: title,
    },
  ];

  return (
    <div className="flex flex-col">
      <LandingHero hideSearchInput />

      <div className="flex flex-col gap-6 lg:w-[83vw] w-full min-h-screen max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
        <BreadcrumbsComponent crumbs={crumbs} />

        <SearchFilter count={count} />

        {isEmpty && !isLoading && <EmptySearch query={searchTerm ?? ""} />}

        <menu className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading &&
            Array.from({ length: paginationLimit.search }).map((_, i) => (
              <div
                key={i}
                className="flex-1 h-32 bg-gray-200 animate-pulse rounded-2xl"
              />
            ))}

          {!isEmpty &&
            !isLoading &&
            searchResults?.map((searchObject) => (
              <SearchResultCard
                key={searchObject?.id}
                searchObject={searchObject}
              />
            ))}
        </menu>

        {totalPages > 1 && (
          <Pagination
            color="primary"
            className="mx-auto my-5"
            page={page}
            total={totalPages}
            onChange={setPage}
          />
        )}
      </div>
    </div>
  );
}
