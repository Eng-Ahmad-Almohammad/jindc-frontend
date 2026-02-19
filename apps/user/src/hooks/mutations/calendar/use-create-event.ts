"use client";

import { apiPost } from "@/api";
import "@/constants";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { CalendarEvent } from "@workspace/types";
import { CreateEventPayload } from "@workspace/types";

export function useCreateEvent() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async (data: CreateEventPayload) => {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        if (key === "section") {
          formData.append(key, value ?? "");
        } else if (value !== null && value !== undefined) {
          formData.append(key, value);
        }
      });

      const response = await apiPost<CalendarEvent, FormData>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_EVENT,
        lang,
        body: formData,
        isFormData: true,
      });

      return response;
    },
  });
}
