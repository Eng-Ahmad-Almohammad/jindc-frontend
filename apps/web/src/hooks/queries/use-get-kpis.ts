"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse, apiGetPaginated } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { KPI } from "@workspace/types";

const transformKpiToMainIndicator = (kpi: KPI): KPI => {
  // Parse current value
  const currentValue = kpi.current_value ? parseFloat(kpi.current_value) : 0;

  // Parse previous value (can be null)
  const previousValue = kpi.previous_value
    ? parseFloat(kpi.previous_value)
    : null;

  // Calculate plain change (current - previous)
  // If no previous value, return null for change and changeColor
  let change: number | null = null;
  let changeColor: string | null = null;

  if (previousValue !== null) {
    change = currentValue - previousValue;

    // Determine change color based on whether change is positive or negative
    if (change > 0) {
      changeColor = kpi.positive_change_color || null;
    } else if (change < 0) {
      changeColor = kpi.negative_change_color || null;
    } else {
      // No change - could use a neutral color or null
      changeColor = "#6b7280";
    }
  }

  return {
    icon_color: "#6b7280",
    icon: "#circle",
    ...kpi,
    currentValue,
    previousValue,
    change,
    changeColor,
  };
};

export const useGetKpis = ({
  isDetailsKpi = false,
  params,
}: {
  isDetailsKpi?: boolean;
  params?: {
    place?: "main" | "gov" | "topic" | "section";
    id?: string;
    gov_code?: string;
    governorate_id?: string;
  };
}) => {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<KPI>>({
    queryKey: ["GetKpis", params, lang],
    queryFn: async () => {
      const response = await apiGetPaginated<KPI>({
        baseUrl: BASE_BACKEND_API,
        endpoint: isDetailsKpi
          ? BackendEndpoints.GET_KPIS_GOVERNORATE_DETAILED
          : BackendEndpoints.GET_KPIS_PUBLIC,
        lang,
        params,
      });

      return {
        ...response,
        data: isDetailsKpi
          ? response?.data
          : (response?.data || []).reduce((acc, kpi) => {
              const mainIndicator = transformKpiToMainIndicator(kpi);

              if (
                !kpi.id ||
                !kpi.name_en ||
                !kpi.name_ar ||
                !kpi?.refresh_period
              ) {
                return acc;
              }

              return [...acc, mainIndicator];
            }, [] as KPI[]),
      };
    },
  });
};
