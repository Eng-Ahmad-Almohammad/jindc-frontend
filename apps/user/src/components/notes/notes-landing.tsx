"use client";

import { isAuthorized } from "@/auth";
import { useGetFeedback } from "@/hooks/queries";
import { useAuthStore } from "@/stores";
import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent, UnauthorizedAlert } from "@workspace/ui";
import { formatDateForAPI } from "@workspace/utils";
import React, { useMemo, useState } from "react";

import { NotesTable } from "./notes-table";
import { SearchBanner, SearchItems } from "./search-banner";

export function NotesLanding() {
  const [page, setPage] = useState(1);
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();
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
    ),
    category: activeSearchFilters.typeSearch || undefined,
  });

  const notes = feedback?.data?.results || [];
  const count = feedback?.data?.count ?? 0;

  const handleSearch = (items: SearchItems) => {
    setActiveSearchFilters(items);
    setPage(1);
  };

  const canReadFeedback = useMemo(
    () =>
      isAuthorized({
        permissions: [
          "cms.feedback.read_feedback",
          "cms.feedback.write_feedback",
        ],
        permissionsMatrix,
        operation: "or",
      }),
    [permissionsMatrix],
  );

  return (
    <section className="   p-4 m-7">
      <BreadcrumbsComponent crumbs={crumbs} className="my-6" />

      {!canReadFeedback && <UnauthorizedAlert />}

      {canReadFeedback && (
        <div className="items-center space-y-4  rounded-2xl  shadow-md bg-white dark:bg-dark-gray-2">
          <SearchBanner onSearch={handleSearch} />

          <NotesTable
            notes={notes}
            count={count}
            page={page}
            onPageChange={setPage}
          />
        </div>
      )}
    </section>
  );
}
