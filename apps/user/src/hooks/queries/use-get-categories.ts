import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/api";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Category } from "@workspace/types";

export function useGetCategories() {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Category[]>>({
    queryKey: ["GetCategories"],
    queryFn: async () => {
      const categories = await apiGet<Category[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_CATEGORIES,
        lang,
      });
      return categories || [];
    },
  });
}
