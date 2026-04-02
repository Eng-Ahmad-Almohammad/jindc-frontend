"use client";

import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { type SupersetGuestToken } from "@workspace/ui";

export const useGenerateSupersetEmbedToken = ({
  dashboardId,
  BASE_BACKEND_API,
}: {
  dashboardId: string;
  BASE_BACKEND_API: string;
}) => {
  const { lang } = useI18n();

  return useQuery({
    queryKey: ["GenerateSupersetEmbedToken", dashboardId],
    queryFn: async () => {
      const response = await apiGet<SupersetGuestToken>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GENERATE_SUPERSET_EMBED_TOKEN,
        lang,
        endpointReplacements: {
          DASHBOARD_ID: dashboardId,
        },
      });

      return response;
    },
  });
};
