import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Folder } from "@workspace/types";

export function useGetSectionFolders({
  sectionId,
  topicId,
}: {
  sectionId: string;
  topicId: string;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<Folder>>({
    queryKey: ["GetFolders", sectionId, topicId],
    queryFn: async () => {
      const sections = await apiGetPaginated<Folder>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_SECTION_FOLDERS_ADMIN,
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
