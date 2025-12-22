"use client";

import { BASE_BACKEND_API } from "@/constants/urls";
import type { SearchParams, SearchResponse } from "@/types";
import { normalizeArabicText } from "@/utils";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export const useGetSearch = (params: SearchParams) => {
  const { lang } = useI18n();

  return useQuery<CustomResponse<SearchResponse>>({
    queryKey: ["GetSearch", params],
    queryFn: async () => {
      // Normalize the search query to handle Arabic definite articles
      const normalizedQuery = normalizeArabicText(params.q.trim());

      const searchParams: Record<string, string> = {
        q: normalizedQuery,
        ...(params.limit !== undefined
          ? { limit: params.limit.toString() }
          : {}),
        ...(params.offset !== undefined
          ? { offset: params.offset.toString() }
          : {}),
        ...(params.providers ? { providers: params.providers } : {}),
        ...(params.type ? { type: params.type } : {}),
        ...(params.is_published ? { is_published: params.is_published } : {}),
      };

      return await apiGet<SearchResponse>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_SEARCH,
        lang,
        params: searchParams,
      });
    },
    enabled: !!params.q && params.q.trim().length > 0,
  });
};
