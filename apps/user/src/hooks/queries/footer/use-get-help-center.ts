import { apiGet } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { HelpCenterCard } from "@workspace/types";

export function useGetHelpCenter({
  BASE_BACKEND_API,
  isPublic = false,
}: {
  BASE_BACKEND_API: string;
  isPublic?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<HelpCenterCard[]>>({
    queryKey: ["GetHelpCenter", isPublic],
    queryFn: async () => {
      const response = await apiGet<HelpCenterCard[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: isPublic
          ? BackendEndpoints.GET_PUBLIC_HELP_CENTER
          : BackendEndpoints.GET_HELP_CENTER,
        lang,
      });

      return response;
    },
  });
}
