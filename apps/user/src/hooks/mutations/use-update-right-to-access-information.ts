"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@/api";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { RightToAccessInformation } from "@workspace/types";

type UpdateRightToAccessInformationPayload = {
  id?: string;
  url: string;
};

export function useUpdateRightToAccessInformation() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      data,
    }: {
      data: UpdateRightToAccessInformationPayload;
    }) => {
      const response = await apiPost<
        CustomResponse<RightToAccessInformation>,
        UpdateRightToAccessInformationPayload
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_RIGHT_TO_ACCESS_INFORMATION,
        lang,
        body: data,
      });

      return response;
    },
  });
}

