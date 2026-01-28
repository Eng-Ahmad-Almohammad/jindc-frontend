import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse, apiGetPaginated } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Policy } from "@workspace/types";

export function useGetPolicies({
  page,
  pageSize = paginationLimit?.policies,
}: {
  page: number;
  pageSize?: number;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<Policy>>({
    queryKey: ["GetPolicies", page, pageSize],
    queryFn: async () => {
      const response = await apiGetPaginated<Policy>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_POLICIES,
        lang,
        params: {
          limit: pageSize,
          offset: (page - 1) * pageSize,
        },
      });

      return response;
    },
  });
}
