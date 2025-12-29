import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse, apiGetPaginated } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";

export function useGetMainTopics() {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<Topic>>({
    queryKey: ["GetTopics"],
    queryFn: async () => {
      const topics = await apiGetPaginated<Topic>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_MAIN_TOPICS,
        lang,
        params: {
          limit: paginationLimit?.topics,
          offset: 1,
        },
      });

      return topics;
    },
  });
}
