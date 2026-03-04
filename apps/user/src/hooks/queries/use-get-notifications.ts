"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import type {
  NotificationType,
  NotificationsListResponse,
} from "@workspace/types";

export function useGetNotifications({
  limit = paginationLimit.notifications,
  offset = 0,
  is_read,
  notification_type,
  enabled = true,
}: {
  limit?: number;
  offset?: number;
  is_read?: boolean;
  notification_type?: NotificationType;
  enabled?: boolean;
} = {}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<NotificationsListResponse>>({
    queryKey: ["GetNotifications", limit, offset, is_read, notification_type],
    queryFn: async () => {
      const response = await apiGet<NotificationsListResponse>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_NOTIFICATIONS,
        lang,
        params: {
          limit,
          offset,
          ...(typeof is_read === "boolean" ? { is_read } : {}),
          ...(notification_type ? { notification_type } : {}),
        },
      });

      return response;
    },
    enabled,
  });
}
