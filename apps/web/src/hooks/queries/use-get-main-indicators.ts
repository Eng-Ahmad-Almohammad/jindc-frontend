"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { KPI, MainIndicator } from "@workspace/types";

/**
 * Transform KPI API response to MainIndicator format
 */
const transformKpiToMainIndicator = (kpi: KPI): MainIndicator | null => {
  if (!kpi.id || !kpi.name_en || !kpi.name_ar || !kpi.refresh_period) {
    return null;
  }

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
    id: kpi.id,
    name_en: kpi.name_en,
    name_ar: kpi.name_ar,
    icon: kpi.icon || "circle", // Default icon if not provided
    iconColor: kpi.icon_color || "#6b7280",
    unit_ar: kpi.unit_ar || "",
    unit_en: kpi.unit_en || "",
    currentValue,
    previousValue,
    change,
    changeColor,
    refreshPeriod: kpi.refresh_period,
  };
};

export type UseGetMainIndicatorsParams = {
  place?: "main" | "gov" | "topic" | "section";
  id?: string;
  gov_code?: string;
};

export const useGetMainIndicators = (params?: UseGetMainIndicatorsParams) => {
  const { lang } = useI18n();
  console.log(params, "params");
  // Build query params object, filtering out undefined values
  const queryParams: Record<string, string> = {};
  if (params?.place) {
    queryParams.place = params.place;
  }
  if (params?.id) {
    queryParams.id = params.id;
  }
  if (params?.gov_code) {
    queryParams.gov_code = params.gov_code;
  }

  return useQuery<MainIndicator[]>({
    queryKey: ["GetMainIndicators", params, lang],
    queryFn: async () => {
      const response = await apiGet<CustomResponse<KPI[]>>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_KPIS_PUBLIC,
        lang,
        params: Object.keys(queryParams).length > 0 ? queryParams : undefined,
      });

      if (response.success && response.data && Array.isArray(response.data)) {
        // Transform KPIs to MainIndicators
        const mainIndicators = response.data
          .map(transformKpiToMainIndicator)
          .filter(
            (indicator): indicator is MainIndicator => indicator !== null,
          );

        return mainIndicators;
      }

      return [];
    },
  });
};
