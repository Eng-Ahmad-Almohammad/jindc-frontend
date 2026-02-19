import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Folder } from "@workspace/types";

export function useGetContent({
  query,
  providers,
  type,
}: {
  query: string;
  providers?: string[];
  type?: string[];
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedSupersetResponse<Folder>>({
    queryKey: ["GetContent", query, providers, type],
    queryFn: async () => {
      const content = await apiGetPaginated<Folder>({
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

      return content as unknown as CustomPaginatedSupersetResponse<Folder>;
    },
  });
}
