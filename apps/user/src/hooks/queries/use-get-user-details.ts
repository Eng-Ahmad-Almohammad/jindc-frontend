"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { User } from "@workspace/types";

export function useGetUserDetails({ userId }: { userId: string }) {
  const { lang } = useI18n();

  return useQuery({
    queryKey: ["GetUserDetails", userId],
    queryFn: async () => {
      const response = await apiGet<User>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_USER_DETAILS,
        lang,
        endpointReplacements: { USER_ID: userId },
      });

      return response;
    },
    enabled: !!userId,
  });
}
