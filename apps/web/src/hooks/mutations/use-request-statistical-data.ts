"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useGetInstructions } from "@/hooks";
import { StatisticalDataRequestSchema } from "@/schemas";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useRequestStatisticalData() {
  const { lang } = useI18n();
  const queryClient = useQueryClient();

  const { data: instructions } = useGetInstructions();

  const statisticalDataRequestInstruction = instructions?.data?.find(
    (instruction) => instruction?.service === "statistical_data_request",
  );

  return useMutation({
    mutationFn: async ({
      data,
    }: {
      data: StatisticalDataRequestSchema;
    }): Promise<CustomResponse<unknown>> => {
      const body = {
        details: data.details,
        reason: data.reason,
        directorate: data.directorate,
        terms_accepted: data.terms_accepted,
        service_instruction: statisticalDataRequestInstruction?.id || "",
      };

      const response = await apiPost<unknown, typeof body>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_NEW_APPLICATION,
        lang,
        body,
        withAuth: true,
        params: { application_type: "request_data" },
      });

      return response;
    },
    onSuccess: () => {
      setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ["GetMyApplications"] });
      }, 500);
    },
  });
}
