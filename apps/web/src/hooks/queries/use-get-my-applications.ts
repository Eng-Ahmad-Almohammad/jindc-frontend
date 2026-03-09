"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useFilters } from "@js-empire/emperor-ui";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import {
  CitizenApplication,
  MyApplicationsParams,
} from "@workspace/types";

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
          ...(filters?.search ? { search: filters.search } : {}),
          ...(filters?.from_date ? { from_date: filters.from_date } : {}),
          ...(filters?.to_date ? { to_date: filters.to_date } : {}),
        },
      });

      return response;
    },
  });
}
