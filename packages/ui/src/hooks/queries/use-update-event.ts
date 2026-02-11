"use client";

import { useMutation } from "@tanstack/react-query";
import { apiPatch } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { CalendarEvent, CreateEventPayload } from "@workspace/types";

export function useUpdateEvent({
  BASE_BACKEND_API,
}: {
  BASE_BACKEND_API: string;
}) {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<CreateEventPayload>;
    }) => {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        if (key === "section") {
          formData.append(key, value ?? "");
        } else if (key === "image" && value instanceof File) {
          formData.append(key, value);
        } else if (value !== null && value !== undefined) {
          if (
            typeof value === "string" ||
            typeof value === "number" ||
            value instanceof File
          ) {
            formData.append(key, value instanceof File ? value : String(value));
          }
        }
      });

      const response = await apiPatch<CalendarEvent, FormData>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_EVENT,
        lang,
        endpointReplacements: {
          EVENT_ID: id,
        },
        body: formData,
        isFormData: true,
      });

      return response;
    },
  });
}
