"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { apiPost } from "@/api";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { ContactUsPayload } from "@workspace/types";

export function useUpdateContactUs() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: ContactUsPayload }) => {
      const response = await apiPost<
        CustomResponse<ContactUsPayload>,
        ContactUsPayload
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.UPDATE_CONTACT_US,
        lang,
        body: data,
      });

      return response;
    },
  });
}
