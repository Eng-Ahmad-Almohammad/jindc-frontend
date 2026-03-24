"use client";

import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import type { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import type { GetMyRemindersParams, ReminderListItem } from "@workspace/types";

export function useGetMyReminders({ limit, offset }: GetMyRemindersParams) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<ReminderListItem>>({
    queryKey: ["GetMyReminders", limit, offset],
    queryFn: async () => {
      return apiGetPaginated<ReminderListItem>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_MY_REMINDERS,
        lang,
        params: {
          limit,
          offset,
        },
        withAuth: true,
      });
    },
  });
}
