"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import type {
  MarkNotificationsReadRequest,
  MarkNotificationsReadResponse,
} from "@workspace/types";

export function useMarkNotificationsRead() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async (
      body: MarkNotificationsReadRequest,
    ): Promise<CustomResponse<MarkNotificationsReadResponse>> => {
      const response = await apiPost<
        MarkNotificationsReadResponse,
        MarkNotificationsReadRequest
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.MARK_NOTIFICATIONS_READ,
        lang,
        body,
      });

      return response;
    },
  });
}
