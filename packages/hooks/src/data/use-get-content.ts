import { useQuery } from "@tanstack/react-query";
import {
  CustomPaginatedSupersetResponse,
  apiGetPaginated,
} from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { SectionFolder } from "@workspace/types";

export function useGetContent({
  BASE_BACKEND_API,
  query,
  providers,
  type,
}: {
  BASE_BACKEND_API: string;
  query: string;
  providers?: string[];
  type?: string[];
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedSupersetResponse<SectionFolder>>({
    queryKey: ["GetContent", query, providers, type],
    queryFn: async () => {
      const content = await apiGetPaginated<SectionFolder>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_CONTENT,
        lang,
        params: {
          limit: paginationLimit?.content,
          offset: 0,
          q: query,
          providers: providers?.join(","),
          type: type?.join(","),
        },
      });

      return content as unknown as CustomPaginatedSupersetResponse<SectionFolder>;
    },
  });
}
