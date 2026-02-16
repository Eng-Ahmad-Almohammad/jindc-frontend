import { apiGet } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Instruction } from "@workspace/types";

export function useGetInstructions({
  BASE_BACKEND_API,
  isPublic = false,
}: {
  BASE_BACKEND_API: string;
  isPublic?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Instruction[]>>({
    queryKey: ["GetInstructions"],
    queryFn: async () => {
      const response = await apiGet<Instruction[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: isPublic
          ? BackendEndpoints.GET_PUBLIC_SERVICES_INSTRUCTIONS
          : BackendEndpoints.GET_ADMIN_SERVICES_INSTRUCTIONS,
        lang,
      });

      return response;
    },
  });
}
