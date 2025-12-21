"use client";

import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { IndicatorChartType } from "@workspace/types";

const dummyIndicatorsChartsData: IndicatorChartType[] = [
  {
    id: "1",
    name_ar: "إجمالي الناتج المحلي",
    name_en: "Total GDB",
    value: 23.13,
    source: "WEO(م)",
    year: 2025,
    color: "green",
    data: [],
  },
  {
    id: "2",
    name_ar: "إجمالي الناتج المحلي",
    name_en: "Total GDB",
    value: 10.13,
    source: "WEO(م)",
    year: 2025,
    color: "green",
  },
  {
    id: "3",
    name_ar: "إجمالي الناتج المحلي",
    name_en: "Total GDB",
    value: 23.13,
    source: "WEO(م)",
    year: 2025,
    color: "red",
  },
  {
    id: "4",
    name_ar: "إجمالي الناتج المحلي",
    name_en: "Total GDB",
    value: 4.133,
    source: "WEO(م)",
    year: 2025,
    color: "green",
  },
  {
    id: "5",
    name_ar: "إجمالي الناتج المحلي",
    name_en: "Total GDB",
    value: 23.13,
    source: "WEO(م)",
    year: 2025,
    color: "red",
  },
  {
    id: "6",
    name_ar: "إجمالي الناتج المحلي",
    name_en: "Total GDB",
    value: 23.13,
    source: "WEO(م)",
    year: 2025,
    color: "red",
  },
];

export const useGetIndicatorsChartsData = () => {
  return useQuery<CustomPaginatedResponse<IndicatorChartType>>({
    queryKey: ["GetIndicatorsChartsData"],
    queryFn: async () => {
      return {
        payload: [...dummyIndicatorsChartsData],
      } as unknown as CustomPaginatedResponse<IndicatorChartType>;
    },
  });
};
