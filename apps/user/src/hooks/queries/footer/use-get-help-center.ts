import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { HelpCenterCard } from "@workspace/types";

export function useGetHelpCenter() {
  const { lang } = useI18n();

  return useQuery<CustomResponse<HelpCenterCard[]>>({
    queryKey: ["GetHelpCenter"],
    queryFn: async () => {
      const response = await apiGet<HelpCenterCard[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_HELP_CENTER,
        lang,
      });

      return response;
    },
  });
}
