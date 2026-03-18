import { usePopulationCalculation } from "@/hooks";
import { useI18n } from "@workspace/i18n";
import Decimal from "decimal.js";
import { useMemo } from "react";

export function useGenderChartHelper({ selectedDate }: { selectedDate: Date }) {
  const { locale } = useI18n();
  const { totalPopulation, populationGlobalVariables, isPending } =
    usePopulationCalculation(selectedDate);

  const chartData = useMemo(() => {
    // Configure Decimal.js to use 9 digits precision (to match Excel)
    Decimal.set({ precision: 9, rounding: Decimal.ROUND_HALF_UP });

    // Convert total population to Decimal for precise calculations
    const totalPopulationDecimal = new Decimal(totalPopulation);

    // Get gender percentages from API data, fallback to defaults if not available
    const malePercentage = new Decimal(
      populationGlobalVariables?.male_population_percentage || 0,
    );
    const femalePercentage = new Decimal(
      populationGlobalVariables?.female_population_percentage || 0,
    );

    // Calculate male and female populations using Decimal.js for precision
    // Male = total * malePercentage, rounded to nearest integer
    const malePopulation = totalPopulationDecimal
      .mul(malePercentage)
      .round()
      .toNumber();

    // Female = total * femalePercentage, rounded to nearest integer
    const femalePopulation = totalPopulationDecimal
      .mul(femalePercentage)
      .round()
      .toNumber();

    // Format values for display with thousand separators
    const maleValue = Math.round(malePopulation).toLocaleString("en-US");
    const femaleValue = Math.round(femalePopulation).toLocaleString("en-US");
    return [
      {
        name: locale?.common?.global?.gender?.male,
        y: malePopulation,
        z: 0,
        color: "var(--color-green-1)",
        value: maleValue,
        thickness: 10,
      },
      {
        name: locale?.common?.global?.gender?.female,
        y: femalePopulation,
        z: 0,
        color: "var(--color-orange-1)",
        value: femaleValue,
        thickness: 80,
      },
    ];
  }, [locale, totalPopulation, populationGlobalVariables]);

  return {
    chartData,
    totalPopulationValue: totalPopulation,
    isPending,
  };
}
