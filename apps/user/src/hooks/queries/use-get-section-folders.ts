import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse, apiGetPaginated } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { SectionFolder } from "@workspace/types";

export function useGetSectionFolders({
  sectionId,
  topicId,
}: {
  sectionId: string;
  topicId: string;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<SectionFolder>>({
    queryKey: ["GetFolders"],
    queryFn: async () => {
      const sections = await apiGetPaginated<SectionFolder>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_SECTION_FOLDERS,
        lang,
        params: {
          limit: paginationLimit?.sections,
          offset: 0,
        },
        endpointReplacements: {
          SECTION_ID: sectionId,
          TOPIC_ID: topicId,
        },
      });

      return sections;
    },
  });
}
