import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { apiGetPaginated } from "@/api";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Section } from "@workspace/types";

export function useGetTopicSections({ topicId }: { topicId: string }) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<Section>>({
    queryKey: ["GetSections"],
    queryFn: async () => {
      const topics = await apiGetPaginated<Section>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_TOPIC_SECTIONS,
        lang,
        params: {
          limit: paginationLimit?.topics,
          offset: 0,
        },
        endpointReplacements: {
          TOPIC_ID: topicId,
        },
      });

      return topics;
    },
  });
}
