"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse, apiPatch } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

type UpdateCurrentCitizenPhoneRequest = {
  phone_number: string;
};

type CurrentCitizenProfile = {
  id: string;
  email: string | null;
  full_name: string;
  phone_number: string | null;
  identity_number: string | null;
  birthdate: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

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

