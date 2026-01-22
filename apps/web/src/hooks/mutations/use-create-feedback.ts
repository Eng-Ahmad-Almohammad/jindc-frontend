"use client";

import { BASE_BACKEND_API } from "@/constants";
import { NotesSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse, apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

type FeedbackResponse = {
  reference_number: string;
};

export function useCreateFeedback() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ data }: { data: Partial<NotesSchema> }) => {
      const response = await apiPost<
        CustomResponse<FeedbackResponse>,
        Partial<NotesSchema>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_FEEDBACK,
        lang,
        body: data,
      });

      return response;
    },
  });
}
