import { apiGetPaginated } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Policy } from "@workspace/types";

export function useGetPolicy({
  BASE_BACKEND_API,
  policyId,
  policySlug,
  isPublic = false,
}: {
  BASE_BACKEND_API: string;
  policyId?: string;
  policySlug?: string;
  isPublic?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<Policy>>({
    queryKey: ["GetPolicy", policyId, policySlug, isPublic],
    enabled: !!policyId || !!policySlug,
    queryFn: async () => {
      const response = await apiGetPaginated<Policy>({
        baseUrl: BASE_BACKEND_API,
        endpoint: isPublic
          ? BackendEndpoints.GET_PUBLIC_POLICY
          : BackendEndpoints.GET_ADMIN_POLICY,
        lang,
        endpointReplacements: {
          POLICY_ID: policyId || "",
          POLICY_SLUG: policySlug || "",
        },
      });

      return response;
    },
  });
}
