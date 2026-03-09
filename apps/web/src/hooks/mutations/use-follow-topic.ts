"use client";

import { apiPost } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useMutation } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { TopicFollow } from "@workspace/types";

export function useFollowTopic() {
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ topicId }: { topicId: string }) => {
      const response = await apiPost<
        CustomResponse<TopicFollow>,
        Record<string, never>
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.POST_TOPIC_FOLLOW,
        lang,
        body: {},
        endpointReplacements: {
          TOPIC_ID: topicId,
        },
      });

      return response;
    },
  });
}
