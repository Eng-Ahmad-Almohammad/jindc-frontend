"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { CreateKPISchema } from "@/schemas";
import { useKPIsStore } from "@/stores";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useCreateKPI() {
  const { lang } = useI18n();
  const queryClient = useQueryClient();
  const { isGovernorateKpi } = useKPIsStore();

  return useMutation({
    mutationFn: async ({
      data,
    }: {
      data: Partial<
        Omit<CreateKPISchema, "previous_value"> & {
          current_year?: number;
          current_quarter?: number;
          previous_value?: number;
        }
      >;
    }) => {
      const response = await apiPost<
        CustomResponse<CreateKPISchema>,
        Partial<
          Omit<CreateKPISchema, "previous_value"> & {
            current_year?: number;
            current_quarter?: number;
            previous_value?: number;
          }
        >
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: isGovernorateKpi
          ? BackendEndpoints.CREATE_GOVERNORATE_KPI
          : BackendEndpoints.CREATE_KPI,
        lang,
        body: {
          current_quarter: 1,
          current_year: new Date().getFullYear(),
          icon: "smile",
          ...data,
          ...(isGovernorateKpi && data?.placements?.[0]?.id
            ? { governorate: data?.placements?.[0]?.id }
            : {}),
        },
      });

      return response;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["GetKPIs"],
      });
    },
  });
}
