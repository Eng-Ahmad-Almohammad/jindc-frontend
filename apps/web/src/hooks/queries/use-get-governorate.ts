"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Governorate } from "@workspace/types";

export function useGetGovernorate({
  govId,
  enabled = true,
}: {
  govId: string;
  enabled?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Governorate>>({
    queryKey: ["GetGovernorate", govId],
    queryFn: async () => {
      const response = await apiGet<Governorate>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_GOVERNORATE_BY_ID,
        lang,
        endpointReplacements: {
          GOV_ID: govId,
        },
      });

      return response;
    },
    enabled: enabled && !!govId && govId !== "",
  });
}
