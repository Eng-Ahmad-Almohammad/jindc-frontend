"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Governorate } from "@workspace/types";

export const useGetGovernorateByCode = (code: string | undefined) => {
  const { lang } = useI18n();

  return useQuery<Governorate | null>({
    queryKey: ["GetGovernorateByCode", code, lang],
    queryFn: async () => {
      if (!code) {
        return null;
      }

      const response = await apiGet<CustomResponse<Governorate[]>>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_GOVERNORATES,
        lang,
        params: {
          code,
        },
      });

      if (response.success && response.data && Array.isArray(response.data)) {
        // API returns an array, but we're filtering by code so we expect one result
        return response.data[0] || null;
      }

      return null;
    },
    enabled: !!code,
  });
};
