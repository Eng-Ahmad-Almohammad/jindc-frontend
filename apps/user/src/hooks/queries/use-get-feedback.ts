"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Note } from "@workspace/types";

export function useGetFeedback({
  page = 1,
  statusSearch,
  typeSearch,
  textSearch,
  fromDate,
  toDate,
  category,
}: {
  page?: number;
  statusSearch?: string;
  typeSearch?: string;
  textSearch?: string;
  fromDate?: string;
  toDate?: string;
  category?: string;
} = {}) {
  const { lang } = useI18n();
  const pageSize = paginationLimit?.notes;

  return useQuery<CustomPaginatedSupersetResponse<Note>>({
    queryKey: [
      "GetFeedback",
      page,
      statusSearch,
      typeSearch,
      textSearch,
      fromDate,
      toDate,
      category,
    ],
    queryFn: async () => {
      const feedback = await apiGetPaginated<Note>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_FEEDBACK_ADMIN,
        lang,
        params: {
          limit: pageSize,
          offset: (page - 1) * pageSize,
          status: statusSearch,
          type: typeSearch,
          search: textSearch,
          created_after: fromDate,
          created_before: toDate,
          category: category,
        },
      });

      return feedback as CustomPaginatedSupersetResponse<Note>;
    },
  });
}
