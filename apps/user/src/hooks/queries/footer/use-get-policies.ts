import { apiGetPaginated } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Policy } from "@workspace/types";

export function useGetPolicies({
  BASE_BACKEND_API,
  isPublic = false,
  page,
  pageSize = paginationLimit?.policies,
}: {
  BASE_BACKEND_API: string;
  isPublic?: boolean;
  page: number;
  pageSize?: number;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<Policy>>({
    queryKey: ["GetPolicies"],
    queryFn: async () => {
      const response = await apiGetPaginated<Policy>({
        baseUrl: BASE_BACKEND_API,
        endpoint: isPublic
          ? BackendEndpoints.GET_PUBLIC_POLICIES
          : BackendEndpoints.GET_ADMIN_POLICIES,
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
