"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import type { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import type { GetMyRemindersParams, ReminderListItem } from "@workspace/types";

export function useGetMyReminders({ limit, offset }: GetMyRemindersParams = {}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<ReminderListItem[]>>({
    queryKey: ["GetMyReminders", limit ?? null, offset ?? null],
    queryFn: async () => {
      return apiGet<ReminderListItem[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_MY_REMINDERS,
        lang,
        params: {
          ...(limit !== undefined ? { limit } : {}),
          ...(offset !== undefined ? { offset } : {}),
        },
        withAuth: true,
      });
    },
  });
}

