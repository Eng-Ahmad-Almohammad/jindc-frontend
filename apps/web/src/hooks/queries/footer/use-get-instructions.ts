import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Instruction } from "@workspace/types";

export function useGetInstructions() {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Instruction[]>>({
    queryKey: ["GetInstructions"],
    queryFn: async () => {
      const response = await apiGet<Instruction[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_PUBLIC_SERVICES_INSTRUCTIONS,
        lang,
      });

      return response;
    },
  });
}
