"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Department } from "@workspace/types";

export function useGetDepartmentDetails({
  departmentId,
  enabled = true,
}: {
  departmentId: string;
  enabled?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Department>>({
    queryKey: ["GetDepartmentDetails", departmentId],
    queryFn: async () => {
      const response = await apiGet<Department>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_DEPARTMENT_DETAILS,
        lang,
        endpointReplacements: { DEPARTMENT_ID: departmentId },
      });

      return response;
    },
    enabled: enabled && !!departmentId,
  });
}
