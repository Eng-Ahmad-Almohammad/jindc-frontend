"use client";

import { useGetFeedback } from "@/hooks/queries";
import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import { formatDateForAPI } from "@workspace/utils";
import React, { useState } from "react";

import { NotesTable } from "./notes-table";
import { SearchBanner, SearchItems } from "./search-banner";

export function NotesLanding() {
  const [page, setPage] = useState(1);
  const { locale } = useI18n();
  const { breadcrumbs } = locale.user.noteManagement;
  const crumbs = [
    {
      title: breadcrumbs.home,
      route: UserRoutes.HOME_PAGE,
    },
    {
      title: breadcrumbs.noteManagement,
      route: UserRoutes.NOTE_MANAGEMENT_PAGE,
    },
  ];
  const [activeSearchFilters, setActiveSearchFilters] = useState<SearchItems>({
    textSearch: "",
    typeSearch: "",
    statusSearch: "",
    fromDate: null,
    toDate: null,
  });
  const { data: feedback } = useGetFeedback({
    page,
    textSearch: activeSearchFilters.textSearch || undefined,
    typeSearch: activeSearchFilters.typeSearch || undefined,
    statusSearch: activeSearchFilters.statusSearch || undefined,
    fromDate: formatDateForAPI(
      activeSearchFilters.fromDate as {
        year: number;
        month: number;
        day: number;
      } | null,
    ),
    toDate: formatDateForAPI(
      activeSearchFilters.toDate as {
        year: number;
        month: number;
        day: number;
      } | null,
      true,
    ), // Add one day for toDate
    category: activeSearchFilters.typeSearch || undefined,
  });

  const notes = feedback?.data?.results || [];
  const count = feedback?.data?.count ?? 0;

  const handleSearch = (items: SearchItems) => {
    setActiveSearchFilters(items); // Update active filters to trigger API call
    setPage(1); // Reset to first page when searching
  };

  return (
    <section className="   p-4 m-7">
      <BreadcrumbsComponent crumbs={crumbs} className="my-6" />
      <div className="items-center space-y-4  rounded-2xl  shadow-md bg-white">
        <SearchBanner onSearch={handleSearch} />
        <NotesTable
          notes={notes}
          count={count}
          page={page}
          onPageChange={setPage}
        />
      </div>
    </section>
  );
}
