"use client";

import { useI18n } from "@workspace/i18n";
import { CustomSelect, getYearOptions } from "@workspace/ui";
import React, { useMemo } from "react";
import { Control, useWatch } from "react-hook-form";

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
        : new Date().getFullYear();
      const year = Number.isFinite(centerYear)
        ? centerYear
        : new Date().getFullYear();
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
