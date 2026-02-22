"use client";

import { useI18n } from "@workspace/i18n";
import React, { useMemo } from "react";
import { Control, useWatch } from "react-hook-form";
import { CustomSelect } from "../custom-select";

const YEAR_RANGE_OFFSET = 5;
const CURRENT_YEAR = new Date().getFullYear();

/**
 * Builds year options centered on the given year (center ± 5).
 */
function getYearOptions(centerYear: number): { id: string; label: string }[] {
  const start = centerYear - YEAR_RANGE_OFFSET;
  const end = centerYear + YEAR_RANGE_OFFSET;
  const options: { id: string; label: string }[] = [];
  for (let y = start; y <= end; y++) {
    options.push({ id: String(y), label: String(y) });
  }
  return options;
}

export type PeriodicDurationSelectProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any, any>;
  name: string;
  refreshPeriod: "year" | "quarter" | undefined;
  onChange?: (value: string) => void;
  className?: string;
  label?: string;
  labelPlacement?: "inside" | "outside" | "outside-left" | "outside-top";
  variant?: "flat" | "bordered" | "faded" | "underlined";
};

export function PeriodicDurationSelect({
  control,
  name,
  refreshPeriod,
  onChange,
  className,
  label,
  labelPlacement = "outside-top",
  variant = "bordered",
}: PeriodicDurationSelectProps) {
  const { locale } = useI18n();
  const value = useWatch({ control, name, defaultValue: "" }) as
    | string
    | undefined;

  const options = useMemo(() => {
    if (refreshPeriod === "quarter") {
      const { quarter } = locale.common.forms.select;
      return [
        { id: "1", label: quarter.quarter1 },
        { id: "2", label: quarter.quarter2 },
        { id: "3", label: quarter.quarter3 },
        { id: "4", label: quarter.quarter4 },
      ];
    }
    if (refreshPeriod === "year") {
      const centerYear = value
        ? Number.parseInt(String(value), 10)
        : CURRENT_YEAR;
      const year = Number.isFinite(centerYear) ? centerYear : CURRENT_YEAR;
      return getYearOptions(year);
    }
    return [];
  }, [refreshPeriod, value, locale.common.forms.select]);

  if (!refreshPeriod) {
    return null;
  }

  const selectLabel = label ?? locale.common.forms.select.periodicDuration;

  return (
    <CustomSelect
      control={control}
      name={name}
      label={selectLabel}
      labelPlacement={labelPlacement}
      variant={variant}
      className={className}
      options={options}
      onChange={onChange}
    />
  );
}
