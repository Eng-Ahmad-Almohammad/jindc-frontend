"use client";

import { BASE_BACKEND_API } from "@/constants/urls";
import { BackendEndpoints } from "@workspace/constants";
import type { SearchParams, SearchResponse } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { useI18n } from "@workspace/i18n";

/**
 * Normalizes Arabic text by removing the definite article "ال" from words
 * This makes "مستشفيات" and "المستشفيات" equivalent for search purposes
 */
const normalizeArabicText = (text: string): string => {
  // Split by spaces to handle multiple words
  const words = text.trim().split(/\s+/);
  
  // Remove "ال" from the beginning of each word
  const normalizedWords = words.map((word) => {
    // Check if word starts with "ال" (Arabic definite article)
    if (word.startsWith("ال") && word.length > 2) {
      return word.substring(2); // Remove "ال" (2 characters)
    }
    return word;
  });
  
  return normalizedWords.join(" ");
};

export const useGetSearch = (params: SearchParams) => {
  const { lang } = useI18n();

  return useQuery<CustomResponse<SearchResponse>>({
    queryKey: ["GetSearch", params],
    queryFn: async () => {
      // Normalize the search query to handle Arabic definite articles
      const normalizedQuery = normalizeArabicText(params.q.trim());
      
      const searchParams: Record<string, string> = {
        q: normalizedQuery,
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
        endpoint: BackendEndpoints.GET_SEARCH,
        lang,
        params: searchParams,
      });
    },
    enabled: !!params.q && params.q.trim().length > 0,
  });
};
