import { useGetPopulationGlobalVariables } from "@/hooks";
import { PopulationGlobalVariables } from "@workspace/types";
import Decimal from "decimal.js";
import { useMemo } from "react";

/**
 * Hook to calculate total population based on selected date and API data
 * Uses exponential growth formula to project population from base year to selected date
 */
export function usePopulationCalculation(selectedDate: Date) {
  const { data: populationGlobalVariables, isPending } =
    useGetPopulationGlobalVariables();

  // Calculate total population from API data using Excel-like formula
  const totalPopulation = useMemo(() => {
    const data = populationGlobalVariables as PopulationGlobalVariables | null;

    // If no data, return fallback value
    if (!data) {
      return 27396711; // Fallback to default value
    }

    // Configure Decimal.js to use 9 digits precision (to match Excel)
    Decimal.set({ precision: 9, rounding: Decimal.ROUND_HALF_UP });

    // Determine base year from updated_at timestamp (assumes data represents end of that year)
    // If updated_at is not available, use current year as fallback
    const baseYear = data.updated_at
      ? new Date(data.updated_at).getFullYear()
      : new Date().getFullYear();

    // Use selected date with current hour of the day
    const now = new Date();
    const selectedDateWithTime = new Date(selectedDate);
    selectedDateWithTime.setHours(
      now.getHours(),
      now.getMinutes(),
      now.getSeconds(),
      now.getMilliseconds(),
    );

    const selectedYear = selectedDateWithTime.getFullYear();

    // Calculate years difference from base year to selected year
    const yearsDifference = selectedYear - baseYear;

    // C9: start of selected year
    const startOfSelectedYear = new Date(selectedYear, 0, 1);

    const msPerHour = 60 * 60 * 1000; // milliseconds in one hour

    // Excel formula: INT((-C9 + NOW()) * 24)
    // Step-by-step explanation:
    // 1. (-C9 + NOW()) = NOW() - C9 = time difference in DAYS (decimal)
    // 2. (-C9 + NOW()) * 24 = converts days to HOURS (still decimal)
    // 3. INT(...) = rounds DOWN to nearest integer (removes minutes/seconds)
    const hoursElapsed = Math.floor(
      (selectedDateWithTime.getTime() - startOfSelectedYear.getTime()) /
        msPerHour,
    );

    // C8: days in selected year (handle leap years)
    const daysInSelectedYear =
      (selectedYear % 4 === 0 && selectedYear % 100 !== 0) ||
      selectedYear % 400 === 0
        ? 366
        : 365;

    const totalHoursInSelectedYear = daysInSelectedYear * 24; // C8 * 24

    // Convert to Decimal for precise calculations
    const hoursElapsedDecimal = new Decimal(hoursElapsed);
    const totalHoursInSelectedYearDecimal = new Decimal(
      totalHoursInSelectedYear,
    );

    // Fraction of selected year elapsed (up to the current hour)
    const fractionOfSelectedYear = hoursElapsedDecimal.div(
      totalHoursInSelectedYearDecimal,
    );

    // Constants from API response (using Decimal for precision)
    const jordanGrowthRate = new Decimal(
      data.growth_rate_of_jordanian_population || 0,
    );
    const nonJordanGrowthRate = new Decimal(
      data.growth_rate_of_non_jordanian_population || 0,
    );
    const jordanBasePopulation = new Decimal(
      data.number_of_jordanian_population_in_end_of_year || 0,
    );
    const nonJordanBasePopulation = new Decimal(
      data.number_of_non_jordanian_population_in_end_of_year || 0,
    );

    // Project population from base year to start of selected year
    // If yearsDifference > 0: project forward
    // If yearsDifference < 0: project backward
    // If yearsDifference === 0: use base population directly
    const yearsDifferenceDecimal = new Decimal(yearsDifference);

    // Project Jordanian population to start of selected year
    // Formula: basePopulation * EXP(growthRate * yearsDifference)
    const jordanYearsExponent = jordanGrowthRate.mul(yearsDifferenceDecimal);
    const jordanProjectedAtStartOfYear = jordanYearsExponent
      .exp()
      .mul(jordanBasePopulation);

    // Project non-Jordanian population to start of selected year
    const nonJordanYearsExponent = nonJordanGrowthRate.mul(
      yearsDifferenceDecimal,
    );
    const nonJordanProjectedAtStartOfYear = nonJordanYearsExponent
      .exp()
      .mul(nonJordanBasePopulation);

    // Now calculate population at the selected date within the selected year
    // Formula: projectedAtStartOfYear * EXP(growthRate * fractionOfSelectedYear)

    // First term: non‑Jordan population
    const nonJordanFractionExponent =
      fractionOfSelectedYear.mul(nonJordanGrowthRate);
    const nonJordanExpValue = nonJordanFractionExponent.exp();
    const nonJordanPopulation = nonJordanExpValue
      .mul(nonJordanProjectedAtStartOfYear)
      .round(); // MROUND to nearest integer

    // Second term: Jordan population
    const jordanFractionExponent = fractionOfSelectedYear.mul(jordanGrowthRate);
    const jordanExpValue = jordanFractionExponent.exp();
    const jordanPopulation = jordanExpValue
      .mul(jordanProjectedAtStartOfYear)
      .round(); // MROUND to nearest integer

    // Return the sum as a number
    return nonJordanPopulation.plus(jordanPopulation).toNumber();
  }, [selectedDate, populationGlobalVariables]);

  return {
    totalPopulation,
    populationGlobalVariables:
      populationGlobalVariables as PopulationGlobalVariables | null,
    isPending,
  };
}
