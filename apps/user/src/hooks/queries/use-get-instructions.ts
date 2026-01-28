import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse, apiGetPaginated } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Instruction } from "@workspace/types";

export function useGetInstructions({
  entry = "admin",
}: {
  entry?: "admin" | "public";
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<Instruction>>({
    queryKey: ["GetInstructions"],
    queryFn: async () => {
      const response = await apiGetPaginated<Instruction>({
        baseUrl: BASE_BACKEND_API,
        endpoint:
          entry === "admin"
            ? BackendEndpoints.GET_ADMIN_SERVICES_INSTRUCTIONS
            : BackendEndpoints.GET_PUBLIC_SERVICES_INSTRUCTIONS,
        lang,
      });

      return response;
    },
  });
}
