"use client";

import { BASE_BACKEND_API } from "@/constants";
import {  CreateReplySchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { apiPatch } from "@/api";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useReplyFeedback() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({
      data,
      feedbackId,
    }: {
      data:Partial<CreateReplySchema>;
      feedbackId: string;
    }) => {
      const response = await apiPatch<
          CustomResponse<CreateReplySchema>,
        Partial<CreateReplySchema>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_REPLY_FEEDBACK,
        lang,
        endpointReplacements: {
          FEEDBACK_ID: feedbackId,
        },
        body: data,
      });
      
      return response;
    },
  });
}
