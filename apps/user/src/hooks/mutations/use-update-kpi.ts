"use client";

import { apiPatch } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { UpdateKPIPayload } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { KPI } from "@workspace/types";

export function useUpdateKPI() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      kpiId,
      data,
      isDetailsKpi,
    }: {
      kpiId: string;
      data: Partial<UpdateKPIPayload>;
      isDetailsKpi?: boolean;
    }) => {
      const endpoint = isDetailsKpi
        ? BackendEndpoints.UPDATE_GOVERNORATE_KPI
        : BackendEndpoints.UPDATE_KPI;

      const response = await apiPatch<
        CustomResponse<KPI>,
        Partial<UpdateKPIPayload>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint,
        lang,
        endpointReplacements: {
          KPI_ID: kpiId,
        },
        body: data,
      });

      return response;
    },
  });
}
