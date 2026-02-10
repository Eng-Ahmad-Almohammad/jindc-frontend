"use client";

import "@/constants";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { CalendarEvent } from "@workspace/types";
import { CreateEventPayload } from "@workspace/types";

export function useCreateEvent({
  BASE_BACKEND_API,
}: {
  BASE_BACKEND_API: string;
}) {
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
