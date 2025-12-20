"use client";

import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { MainTopic } from "@workspace/types";

const dummyMainTopics: MainTopic[] = [
  {
    id: "5",
    name_en: "Economy",
    name_ar: "الاقتصاد",
    description_en: "Banks and Finance, Trade, Labor and Employment",
    description_ar: "المصارف والتمويل، التجارة، العمل والتوظيف",
    iconType: "dollar",
  },
  {
    id: "4",
    name_en: "Agriculture",
    name_ar: "الزراعة",
    description_en: "Banks and Finance, Trade, Labor and Employment",
    description_ar: "المصارف والتمويل، التجارة، العمل والتوظيف",
    iconType: "plant",
  },
  {
    id: "3",
    name_en: "Environment",
    name_ar: "البيئة",
    description_en: "Banks and Finance, Trade, Labor and Employment",
    description_ar: "المصارف والتمويل، التجارة، العمل والتوظيف",
    iconType: "trees",
  },
  {
    id: "2",
    name_en: "Industry and Establishments",
    name_ar: "الصناعة والمنشآت",
    description_en: "Environment, Energy, Water, Strategic Minerals",
    description_ar: "البيئة، الطاقة، المياه، المعادن الاستراتيجية",
    iconType: "factory",
  },
  {
    id: "1",
    name_en: "Digitization and Information Technology",
    name_ar: "الرقمنة وتكنولوجيا المعلومات",
    description_en: "Information and Communication Technology",
    description_ar: "تكنولوجيا المعلومات والاتصالات",
    iconType: "wifi",
  },
];

export const useGetMainTopics = () => {
  return useQuery<CustomPaginatedResponse<MainTopic>>({
    queryKey: ["GetMainTopics"],
    queryFn: async () => {
      return {
        payload: [...dummyMainTopics, ...dummyMainTopics],
      } as unknown as CustomPaginatedResponse<MainTopic>;
    },
  });
};
