"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { CitizenApplication } from "@workspace/types";

export function useGetApplicationDetails({ id }: { id: string }) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<CitizenApplication>>({
    queryKey: ["GetApplicationDetails", id],
    queryFn: async () => {
      const response = await apiGet<CitizenApplication>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_APPLICATION_DETAILS,
        lang,
        endpointReplacements: { APPLICATION_ID: id },
      });

      return response;
    },
    enabled: !!id,
  });
}
