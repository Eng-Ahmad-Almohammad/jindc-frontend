"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse, apiGetPaginated } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Dashboard } from "@workspace/types";

export const useGetSectionDashboards = ({
  sectionId,
}: {
  sectionId: string;
}) => {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<Dashboard>>({
    queryKey: ["GetSectionDashboards", sectionId, lang],
    enabled: !!sectionId,
    queryFn: async () => {
      const response = await apiGetPaginated<Dashboard>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_SECTION_DASHBOARDS,
        lang,
        params: {
          section_id: sectionId,
        },
      });

      return response;
    },
  });
};
