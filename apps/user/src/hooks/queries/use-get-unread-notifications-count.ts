"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import type { UnreadNotificationsCountResponse } from "@workspace/types";

export function useGetUnreadNotificationsCount({
  enabled = true,
  refetchInterval,
}: {
  enabled?: boolean;
  refetchInterval?: number | false;
} = {}) {
  const { lang } = useI18n();
  return useQuery<CustomResponse<UnreadNotificationsCountResponse>>({
    queryKey: ["GetUnreadNotificationsCount"],
    queryFn: async () => {
      const response = await apiGet<UnreadNotificationsCountResponse>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_UNREAD_NOTIFICATIONS_COUNT,
        lang,
      });

      return response;
    },
    enabled,
    refetchInterval,
  });
}
