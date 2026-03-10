"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useFilters } from "@js-empire/emperor-ui";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { CitizenApplication, MyApplicationsParams } from "@workspace/types";

export function useGetMyApplications() {
  const { lang } = useI18n();
  const { filters } = useFilters<MyApplicationsParams>();

  return useQuery<CustomResponse<CitizenApplication[]>>({
    queryKey: ["GetMyApplications", ...Object.values(filters || {})],
    queryFn: async () => {
      const response = await apiGet<CitizenApplication[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_MY_APPLICATIONS,
        lang,
        params: {
          ...filters,
          ...(filters?.created_after
            ? { created_after: filters.created_after }
            : {}),
          ...(filters?.created_before
            ? { created_before: filters.created_before }
            : {}),
        },
        withAuth: true,
      });

      return response;
    },
  });
}
