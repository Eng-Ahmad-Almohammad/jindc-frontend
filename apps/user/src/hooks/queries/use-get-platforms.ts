import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Platform } from "@workspace/types";

export function useGetPlatforms() {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Platform[]>>({
    queryKey: ["GetPlatforms"],
    queryFn: async () => {
      const response = await apiGet<Platform[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_PLATFORMS,
        lang,
      });
      return response;
    },
  });
}
