"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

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

export function useGetCurrentCitizenProfile() {
  const { lang } = useI18n();

  return useQuery<CustomResponse<CurrentCitizenProfile>>({
    queryKey: ["GetCurrentCitizenProfile", lang],
    queryFn: async () => {
      const response = await apiGet<CurrentCitizenProfile>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_CURRENT_USER_PROFILE,
        lang,
      });

      return response;
    },
  });
}

