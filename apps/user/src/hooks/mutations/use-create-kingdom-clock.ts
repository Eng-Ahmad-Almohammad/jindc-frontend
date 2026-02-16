"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { ClockKingdomSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useCreateKingdomClock() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: Partial<ClockKingdomSchema> }) => {
      const response = await apiPost<
        CustomResponse<ClockKingdomSchema>,
        Partial<ClockKingdomSchema>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_POPULATION_CLOCK_KINGDOM,
        lang,
        body: data,
      });

      return response;
    },
  });
}
