"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Directorate } from "@workspace/types";

/** Fetches active public directorates for the statistical data request form. */
export function useGetPublicDirectorates() {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Directorate[]>>({
    queryKey: ["GetPublicDirectorates"],
    queryFn: async () => {
      const response = await apiGet<Directorate[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_PUBLIC_DIRECTORATES,
        lang,
        withAuth: false,
      });

      return response;
    },
  });
}
