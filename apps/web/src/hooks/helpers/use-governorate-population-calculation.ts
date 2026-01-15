import Decimal from "decimal.js";
import { useMemo } from "react";

type GovernorateData = {
  growthRate?: number;
  populationEndOf2024?: number;
  area?: number;
  population?: number;
  density?: number;
  unemploymentRate?: number;
  water?: number;
};

/**
 * Hook to calculate governorate population based on exponential growth formula
 * Uses the same Excel-like formula as global population but with governorate-specific data
 */
export function useGovernoratePopulationCalculation(
  governorateData?: GovernorateData | null,
) {
  console.log("governorateData11", governorateData);
  const governoratePopulation = useMemo(() => {
    // If no governorate population data, return 0
    if (!governorateData || governorateData.populationEndOf2024 === 0) {
      return 0;
    }

    // Configure Decimal.js to use 9 digits precision (to match Excel)
    Decimal.set({ precision: 9, rounding: Decimal.ROUND_HALF_UP });

    const now = new Date();
    const year = now.getFullYear();

    // C9: start of current year (1/1/{year})
    const startOfYear = new Date(year, 0, 1);

    const msPerHour = 60 * 60 * 1000; // milliseconds in one hour

    // Excel formula: INT((-C9 + NOW()) * 24)
    // Calculate hours elapsed from start of year to now
    const hoursElapsed = Math.floor(
      (now.getTime() - startOfYear.getTime()) / msPerHour,
    );

    // C8: days in year (handle leap years)
    const daysInYear =
      (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 366 : 365;

    const totalHoursInYear = daysInYear * 24; // C8 * 24

    // Convert to Decimal for precise calculations
    const hoursElapsedDecimal = new Decimal(hoursElapsed);
    const totalHoursInYearDecimal = new Decimal(totalHoursInYear);

    // Fraction of year elapsed (up to the current hour)
    const fractionOfYear = hoursElapsedDecimal.div(totalHoursInYearDecimal);

    // D6: growth rate (per governorate)
    const growthRate = new Decimal(governorateData?.growthRate || 0);
    // D7: population at end of 2024 (per governorate)
    const basePopulation = new Decimal(
      governorateData?.populationEndOf2024 || 0,
    );

    // Calculate: EXP(fractionOfYear * growthRate) * basePopulation
    const exponent = fractionOfYear.mul(growthRate);
    const expValue = exponent.exp();
    const population = expValue.mul(basePopulation).round(); // MROUND to nearest integer

    return population.toNumber();
  }, [governorateData]);
  console.log("governoratePopulation", governoratePopulation);
  return governoratePopulation;
}
