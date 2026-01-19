"use client";

import { BASE_BACKEND_API } from "@/constants/urls";
import { useGetSearchHelper } from "@/hooks";
import { normalizeArabicText } from "@/utils";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export const useGetSearchSuggestions = ({ limit = 5 }: { limit?: number }) => {
  const { lang } = useI18n();
  const { searchTerm } = useGetSearchHelper();

  return useQuery({
    queryKey: ["GetSearchSuggestions", searchTerm, limit],
    queryFn: async () => {
      const response = await apiGet<{
        completions: string[];
      }>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_SEARCH_SUGGESTIONS,
        lang,
        params: {
          limit,
          ...(searchTerm ? { q: normalizeArabicText(searchTerm?.trim()) } : {}),
        },
      });

      return response;
    },
  });
};
