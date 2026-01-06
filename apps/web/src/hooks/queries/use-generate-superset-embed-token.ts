"use client";

import { BASE_BACKEND_API } from "@/constants";
import { SupersetGuestToken } from "@/types/superset";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export const useGenerateSupersetEmbedToken = ({
  dashboardId,
}: {
  dashboardId: string;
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

      console.log("response: ", response);

      return response;
    },
  });
};
