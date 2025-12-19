import { useI18n } from "@workspace/i18n";
import Decimal from "decimal.js";
import { useMemo } from "react";

export function useGenderChartHelper({ selectedDate }: { selectedDate: Date }) {
    const { locale, } = useI18n();

    // Calculate total population numeric value based on selected date & current hour (Excel-like formula)
    const totalPopulationValue = useMemo(() => {
        // Configure Decimal.js to use 9 digits precision (to match Excel)
        Decimal.set({ precision: 9, rounding: Decimal.ROUND_HALF_UP });

        // Use selected date with current hour of the day
        const now = new Date();
        const selectedDateWithTime = new Date(selectedDate);
        selectedDateWithTime.setHours(
            now.getHours(),
            now.getMinutes(),
            now.getSeconds(),
            now.getMilliseconds(),
        );

        const year = selectedDateWithTime.getFullYear();

        // C9: start of selected year
        const startOfYear = new Date(year, 0, 1);

        const msPerHour = 60 * 60 * 1000; // milliseconds in one hour

        // Excel formula: INT((-C9 + NOW()) * 24)
        // Step-by-step explanation:
        // 1. (-C9 + NOW()) = NOW() - C9 = time difference in DAYS (decimal)
        //    Example: If selected date is Jan 15, 2025 at 3:30 PM, and C9 is Jan 1, 2025 at 00:00,
        //    then (-C9 + NOW()) = 14.6458 days (14 days + 15.5 hours = 14.6458 days)
        //
        // 2. (-C9 + NOW()) * 24 = converts days to HOURS (still decimal)
        //    Example: 14.6458 days * 24 = 351.5 hours (351 hours + 30 minutes)
        //
        // 3. INT(...) = rounds DOWN to nearest integer (removes minutes/seconds)
        //    Example: INT(351.5) = 351 (only full hours count)
        //
        // JavaScript equivalent:
        // - selectedDateWithTime.getTime() - startOfYear.getTime() = difference in MILLISECONDS
        // - Dividing by msPerHour converts to hours (decimal)
        // - Math.floor() = JavaScript equivalent of Excel's INT() function
        const hoursElapsed = Math.floor(
            (selectedDateWithTime.getTime() - startOfYear.getTime()) / msPerHour,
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
        // Constants from your Excel mapping (using Decimal for precision)
        const jordanGrowthRate = new Decimal(0.019); // C6
        const nonJordanGrowthRate = new Decimal(0.018); // D6
        const jordanBasePopulation = new Decimal(8151989); // C7
        const nonJordanBasePopulation = new Decimal(3582046); // D7

        // First term: non‑Jordan population
        // EXP(fractionOfYear * nonJordanGrowthRate) * nonJordanBasePopulation
        const nonJordanExponent = fractionOfYear.mul(nonJordanGrowthRate);
        const nonJordanExpValue = nonJordanExponent.exp();
        const nonJordanPopulation = nonJordanExpValue
            .mul(nonJordanBasePopulation)
            .round(); // MROUND to nearest integer

        // Second term: Jordan population
        // EXP(fractionOfYear * jordanGrowthRate) * jordanBasePopulation
        const jordanExponent = fractionOfYear.mul(jordanGrowthRate);
        const jordanExpValue = jordanExponent.exp();
        const jordanPopulation = jordanExpValue.mul(jordanBasePopulation).round(); // MROUND to nearest integer

        // Return the sum as a number
        return nonJordanPopulation.plus(jordanPopulation).toNumber();
    }, [selectedDate]);

    const chartData = useMemo(() => {
        // Configure Decimal.js to use 9 digits precision (to match Excel)
        Decimal.set({ precision: 9, rounding: Decimal.ROUND_HALF_UP });

        // Convert total population to Decimal for precise calculations
        const totalPopulationDecimal = new Decimal(totalPopulationValue);

        // Male percentage: 0.529 (52.9%)
        const malePercentage = new Decimal(0.529);
        // Female percentage: 0.471 (47.1%)
        const femalePercentage = new Decimal(0.471);

        // Calculate male and female populations using Decimal.js for precision
        // Male = total * 0.529, rounded to nearest integer
        const malePopulation = totalPopulationDecimal
            .mul(malePercentage)
            .round()
            .toNumber();

        // Female = total * 0.471, rounded to nearest integer
        const femalePopulation = totalPopulationDecimal
            .mul(femalePercentage)
            .round()
            .toNumber();

        // Format values for display (rounded to nearest thousand)
        const maleValue = Math.round(malePopulation / 1000).toString();
        const femaleValue = Math.round(femalePopulation / 1000).toString();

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
    }, [locale, totalPopulationValue,]);

    return {
        chartData, totalPopulationValue
    }
}