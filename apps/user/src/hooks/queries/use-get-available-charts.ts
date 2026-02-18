import { apiGetPaginated } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { BackendEndpoints, paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { AvailableChart } from "@workspace/types";

export function useGetAvailableCharts({
  search = "",
  chart_type = "big_number",
  page_size = paginationLimit?.charts,
  page = 1,
}: {
  search?: string;
  chart_type?: "big_number" | "big_number_with_trend";
  page_size?: number;
  page?: number;
}) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedSupersetResponse<AvailableChart>>({
    queryKey: ["GetAvailableCharts", search, chart_type, page_size, page],
    queryFn: async () => {
      const charts = await apiGetPaginated<AvailableChart>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_AVAILABLE_CHARTS,
        lang,
        params: {
          page_size,
          page,
          search,
          chart_type,
        },
      });

      return charts as unknown as CustomPaginatedSupersetResponse<AvailableChart>;
    },
  });
}
