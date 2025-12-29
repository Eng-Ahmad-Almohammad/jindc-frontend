import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse, apiGetPaginated } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { TopicSection } from "@workspace/types";

export function useGetTopicSections({ topicId }: { topicId: string }) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<TopicSection>>({
    queryKey: ["GetSections"],
    queryFn: async () => {
      const topics = await apiGetPaginated<TopicSection>({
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
