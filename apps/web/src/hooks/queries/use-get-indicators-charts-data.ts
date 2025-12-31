"use client";

import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { IndicatorChartType } from "@workspace/types";

// Data generation utility library
const DataGenerator = {
  // Generate random number between min and max
  random: (min: number, max: number) => Math.random() * (max - min) + min,

  // Generate random integer
  randomInt: (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min,

  // Generate volatile/fluctuating data
  generateVolatile: (
    count: number,
    baseValue: number,
    volatility: number,
    color: string,
  ) => {
    const data = [];
    let currentValue = baseValue;
    for (let i = 0; i < count; i++) {
      const change = DataGenerator.random(-volatility, volatility);
      currentValue = Math.max(0, currentValue + change);
      data.push({
        name: `${i + 1}`,
        y: Number(currentValue.toFixed(2)),
        z: 0,
        color,
        value: currentValue.toFixed(2),
        thickness: 2,
      });
    }
    return data;
  },
};

const dataPoints = 300;

const dummyIndicatorsChartsData: IndicatorChartType[] = [
  {
    id: "1",
    name_ar: "إجمالي الناتج المحلي",
    name_en: "Total GDB",
    value: 23.13,
    source: "WEO(م)",
    year: 2025,
    color: "green",
    data: DataGenerator.generateVolatile(dataPoints, 20.5, 2.5, "#ef4444"),
  },
  {
    id: "2",
    name_ar: "إجمالي الناتج المحلي",
    name_en: "Total GDB",
    value: 10.13,
    source: "WEO(م)",
    year: 2025,
    color: "green",
    data: DataGenerator.generateVolatile(dataPoints, 20.5, 2.5, "#ef4444"),
  },
  {
    id: "3",
    name_ar: "إجمالي الناتج المحلي",
    name_en: "Total GDB",
    value: 23.13,
    source: "WEO(م)",
    year: 2025,
    color: "red",
    data: DataGenerator.generateVolatile(dataPoints, 20.5, 2.5, "#ef4444"),
  },
  {
    id: "4",
    name_ar: "إجمالي الناتج المحلي",
    name_en: "Total GDB",
    value: 4.133,
    source: "WEO(م)",
    year: 2025,
    color: "green",
    data: DataGenerator.generateVolatile(dataPoints, 20.5, 2.5, "#ef4444"),
  },
  {
    id: "5",
    name_ar: "إجمالي الناتج المحلي",
    name_en: "Total GDB",
    value: 23.13,
    source: "WEO(م)",
    year: 2025,
    color: "red",
    data: DataGenerator.generateVolatile(dataPoints, 20.5, 2.5, "#ef4444"),
  },
  {
    id: "6",
    name_ar: "إجمالي الناتج المحلي",
    name_en: "Total GDB",
    value: 23.13,
    source: "WEO(م)",
    year: 2025,
    color: "red",
    data: DataGenerator.generateVolatile(dataPoints, 20.5, 2.5, "#ef4444"),
  },
];

export const useGetIndicatorsChartsData = () => {
  return useQuery<CustomPaginatedResponse<IndicatorChartType>>({
    queryKey: ["GetIndicatorsChartsData"],
    queryFn: async () => {
      return {
        data: [...dummyIndicatorsChartsData],
      } as unknown as CustomPaginatedResponse<IndicatorChartType>;
    },
  });
};
