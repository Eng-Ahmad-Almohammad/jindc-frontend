import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Section } from "@workspace/types";

export function useGetAvailableSections({ search }: { search?: string }) {
  const { lang } = useI18n();

  return useQuery<
    CustomResponse<{
      sections: Section[];
    }>
  >({
    queryKey: ["GetAvailableSections", search],
    queryFn: async () => {
      const sections = await apiGet<{
        sections: Section[];
      }>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_AVAILABLE_SECTIONS,
        lang,
        params: {
          limit: paginationLimit?.sections,
          offset: 0,
          search,
        },
      });

      return sections;
    },
  });
}
