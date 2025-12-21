"use client";

import { BASE_BACKEND_API } from "@/constants/urls";
import { Endpoints } from "@/enums";
import type { SearchParams, SearchResponse } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { useI18n } from "@workspace/i18n";

export const useGetSearch = (params: SearchParams) => {
  const { lang } = useI18n();

  return useQuery<CustomResponse<SearchResponse>>({
    queryKey: ["GetSearch", params],
    queryFn: async () => {
      const searchParams: Record<string, string> = {
        q: params.q.trim(),
      };

      if (params.limit !== undefined) {
        searchParams.limit = params.limit.toString();
      }
      if (params.offset !== undefined) {
        searchParams.offset = params.offset.toString();
      }
      if (params.providers) {
        searchParams.providers = params.providers;
      }
      if (params.type) {
        searchParams.type = params.type;
      }
      if (params.is_published) {
        searchParams.is_published = params.is_published;
      }

      return await apiGet<SearchResponse>({
        baseUrl: BASE_BACKEND_API,
        endpoint: Endpoints.GET_SEARCH,
        lang,
        params: searchParams,
      });
    },
    enabled: !!params.q && params.q.trim().length > 0,
  });
};
