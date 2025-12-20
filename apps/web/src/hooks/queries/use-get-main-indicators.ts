"use client";

import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { MainIndicator } from "@workspace/types";

const dummyMainIndicators: MainIndicator[] = [
  {
    id: "1",
    name_en: "Inflation Rate",
    name_ar: "معدل التضخم",
    currentValue: 2325,
    previousValue: 1930,
    changePercentage: 18.6,
    iconColor: "green",
    iconType: "money",
  },
  {
    id: "2",
    name_en: "GDP Growth at Constant Prices",
    name_ar: "نمو الناتج المحلي الاجمالي بالأسعار الثابتة",
    currentValue: 2325,
    previousValue: 1930,
    changePercentage: 18.6,
    iconColor: "red",
    iconType: "money",
  },
  {
    id: "3",
    name_en: "Cumulative Trade Balance",
    name_ar: "الميزان التجاري التراكمي",
    currentValue: 2325,
    previousValue: 1930,
    changePercentage: 18.6,
    iconColor: "red",
    iconType: "money",
  },
  {
    id: "4",
    name_en: "Unemployment Rate",
    name_ar: "معدل البطالة",
    currentValue: 2325,
    previousValue: 1930,
    changePercentage: 18.6,
    iconColor: "gray",
    iconType: "graph",
  },
];

export const useGetMainIndicators = () => {
  //   const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<MainIndicator>>({
    queryKey: ["GetMainIndicators"],
    queryFn: async () => {
      //   const mainIndicators = await apiGetPaginated<MainIndicator>({
      //     baseUrl: BASE_BACKEND_API,
      //     endpoint: Endpoints.GET_MAIN_INDICATORS,
      //     lang,
      //   });

      return {
        payload: [...dummyMainIndicators, ...dummyMainIndicators],
      } as unknown as CustomPaginatedResponse<MainIndicator>;
    },
  });
};
