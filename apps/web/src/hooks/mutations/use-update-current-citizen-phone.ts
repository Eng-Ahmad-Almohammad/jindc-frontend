"use client";

import { apiPatch } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import {
  CurrentCitizenProfile,
  UpdateCurrentCitizenPhoneRequest,
} from "@workspace/types";

export function useUpdateCurrentCitizenPhone() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async (payload: UpdateCurrentCitizenPhoneRequest) => {
      const response = await apiPatch<
        CustomResponse<CurrentCitizenProfile>,
        UpdateCurrentCitizenPhoneRequest
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_CURRENT_USER_PROFILE,
        lang,
        body: payload,
      });

      return response;
    },
  });
}
