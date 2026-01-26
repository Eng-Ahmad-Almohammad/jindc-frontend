"use client";

import { BASE_BACKEND_API } from "@/constants/urls";
import { useGetSearchHelper } from "@/hooks";
import type { SearchObject } from "@/types";
import { normalizeArabicText } from "@/utils";
import { useQuery } from "@tanstack/react-query";
import {
  CustomPaginatedSupersetResponse,
  apiGetPaginated,
} from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export const useGetSearchResults = ({
  pageSize = paginationLimit.search,
  page = 1,
}: {
  pageSize?: number;
  page?: number;
}) => {
  const { lang } = useI18n();
  const { searchTerm, searchCategory, searchContentId } = useGetSearchHelper();

  return useQuery<CustomPaginatedSupersetResponse<SearchObject>>({
    queryKey: [
      "GetSearchResults",
      searchTerm,
      searchCategory,
      searchContentId,
      pageSize,
      page,
    ],
    queryFn: async () => {
      const response = await apiGetPaginated<SearchObject>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_SEARCH,
        lang,
        params: {
          limit: pageSize,
          offset: (page - 1) * pageSize,
          ...(searchTerm ? { q: normalizeArabicText(searchTerm?.trim()) } : {}),
          ...(searchContentId && searchContentId !== "all"
            ? { categories: searchContentId }
            : {}),
          ...(searchCategory && searchCategory !== "all"
            ? { providers: searchCategory }
            : {}),
        },
      });

      return response as unknown as CustomPaginatedSupersetResponse<SearchObject>;
    },
  });
};
