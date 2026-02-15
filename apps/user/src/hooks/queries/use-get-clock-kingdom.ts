import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/api";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { PopulationGlobalVariables } from "@workspace/types";

export function useGetClockKingdom() {
  const { lang } = useI18n();

  return useQuery<CustomResponse<PopulationGlobalVariables[]> | null>({
    queryKey: ["GetClockKingdom"],
    queryFn: async () => {
      const response = await apiGet<PopulationGlobalVariables[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_POPULATION_CLOCK_KINGDOM,
        lang,
      });
      return response || null;
    },
  });
}
