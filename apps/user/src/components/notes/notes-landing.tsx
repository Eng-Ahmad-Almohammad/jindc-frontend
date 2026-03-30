"use client";

import { isAuthorized } from "@/auth";
import { NotesTable, SearchBanner, SearchItems } from "@/components";
import { useExportFeedbackToExcel } from "@/hooks";
import { useGetFeedback } from "@/hooks/queries";
import { useAuthStore } from "@/stores";
import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent, UnauthorizedAlert } from "@workspace/ui";
import { formatDateForAPI } from "@workspace/utils";
import React, { useCallback, useMemo, useState } from "react";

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

  const feedbackResults = feedback?.data?.results;
  const notes = useMemo(() => feedbackResults ?? [], [feedbackResults]);
  const count = feedback?.data?.count ?? 0;

  const { mutate: exportFeedback, isPending: isExportPending } =
    useExportFeedbackToExcel();

  const handleSearch = (items: SearchItems) => {
    setActiveSearchFilters(items);
    setPage(1);
  };

  const handleExportExcel = useCallback(() => {
    exportFeedback({
      status:
        (activeSearchFilters.statusSearch as "open" | "closed" | "") ||
        undefined,
      category: activeSearchFilters.typeSearch || undefined,
      search: activeSearchFilters.textSearch || undefined,
      created_after: formatDateForAPI(
        activeSearchFilters.fromDate as {
          year: number;
          month: number;
          day: number;
        } | null,
      ),
      created_before: formatDateForAPI(
        activeSearchFilters.toDate as {
          year: number;
          month: number;
          day: number;
        } | null,
        true,
      ),
    });
  }, [activeSearchFilters, exportFeedback]);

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
          <SearchBanner
            onSearch={handleSearch}
            onExportExcel={handleExportExcel}
            isExportDisabled={notes.length === 0 || isExportPending}
          />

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
