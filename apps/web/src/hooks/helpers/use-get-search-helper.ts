"use client";

import { SearchCategory } from "@/types";
import { PreservedKeys } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

export const useGetSearchHelper = () => {
  const searchParams = useSearchParams();
  const { locale } = useI18n();

  const searchTerm = searchParams.get(PreservedKeys.SEARCH_TERM_QUERY);
  const searchCategory = searchParams.get(PreservedKeys.SEARCH_CATEGORY_QUERY);
  const searchContentId = searchParams.get(
    PreservedKeys.SEARCH_CONTENT_ID_QUERY,
  );

  const { searchPage } = locale.common.global.search;

  const searchCategories: { value: SearchCategory; label: string }[] = useMemo(
    () => [
      {
        value: "all",
        label: searchPage.filters.all,
      },
      {
        value: "content_nodes",
        label: searchPage.filters.contents,
      },
      {
        value: "datasets",
        label: searchPage.filters.tables,
      },
      {
        value: "dashboards",
        label: searchPage.filters.dashboards,
      },
      {
        value: "kpis",
        label: searchPage.filters.kpis,
      },
      {
        value: "kpi_with_trends",
        label: searchPage.filters.kpiWithTrends,
      },
      {
        value: "governorates",
        label: searchPage.filters.governorates,
      },
      {
        value: "regions",
        label: searchPage.filters.regions,
      },
      {
        value: "districts",
        label: searchPage.filters.districts,
      },
    ],
    [searchPage],
  );

  return {
    searchTerm,
    searchCategory,
    searchCategories,
    searchContentId,
  };
};
