"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import type { CreateReminderPayload, Reminder } from "@workspace/types";

export function useCreateReminder() {
  const { lang } = useI18n();

  return useMutation<CustomResponse<Reminder>, unknown, CreateReminderPayload>({
    mutationFn: async (payload) => {
      return apiPost<Reminder, CreateReminderPayload>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_REMINDER,
        lang,
        body: payload,
      });
    },
  });
}
