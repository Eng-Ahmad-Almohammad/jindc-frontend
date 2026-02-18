import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse, apiGetPaginated } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Policy } from "@workspace/types";

export function useGetPolicy({
  policyId,
  policySlug,
}: {
  policyId?: string;
  policySlug?: string;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<Policy>>({
    queryKey: ["GetPolicy", policyId, policySlug],
    enabled: !!policyId || !!policySlug,
    queryFn: async () => {
      const response = await apiGetPaginated<Policy>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_PUBLIC_POLICY,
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
