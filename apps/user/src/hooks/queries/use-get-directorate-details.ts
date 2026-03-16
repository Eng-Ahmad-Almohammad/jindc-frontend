"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Directorate } from "@workspace/types";

export function useGetDirectorateDetails({
  directorateId,
  enabled = true,
}: {
  directorateId: string;
  enabled?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Directorate>>({
    queryKey: ["GetDirectorateDetails", directorateId],
    queryFn: async () => {
      const response = await apiGet<Directorate>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_DIRECTORATE_DETAILS,
        lang,
        endpointReplacements: { DIRECTORATE_ID: directorateId },
      });

      return response;
    },
    enabled: enabled && !!directorateId,
  });
}
