"use client";

import { useI18n } from "@workspace/i18n";
import { CustomSelect, getYearOptions } from "@workspace/ui";
import React, { useEffect, useMemo } from "react";
import {
  Control,
  FieldValues,
  Path,
  UseFormSetValue,
  useWatch,
} from "react-hook-form";

export type PeriodicDurationSelectProps<T extends FieldValues = FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  refreshPeriod: "year" | "quarter" | undefined;
  onChange?: (value: string) => void;
  className?: string;
  label?: string;
  labelPlacement?: "inside" | "outside" | "outside-left" | "outside-top";
  variant?: "flat" | "bordered" | "faded" | "underlined";
  setValue?: UseFormSetValue<T>;
};

export function PeriodicDurationSelect<T extends FieldValues>({
  control,
  name,
  refreshPeriod,
  onChange,
  className,
  label,
  labelPlacement = "outside-top",
  variant = "bordered",
  setValue,
}: PeriodicDurationSelectProps<T>) {
  const { locale } = useI18n();
  const VALID_QUARTER_VALUES = ["1", "2", "3", "4"];

  const periodicDurationValue = useWatch({
    control,
    name,
    defaultValue: "" as T[Path<T>],
  }) as T[Path<T>] | undefined;

  useEffect(() => {
    if (refreshPeriod === "year") {
      const shouldDefaultToYear =
        !periodicDurationValue ||
        VALID_QUARTER_VALUES.includes(periodicDurationValue);
      if (shouldDefaultToYear) {
        setValue?.(
          "periodic_duration" as unknown as Path<T>,
          String(new Date().getFullYear()) as T[Path<T>],
        );
      }
    } else if (refreshPeriod === "quarter") {
      const shouldDefaultToQuarter =
        !periodicDurationValue ||
        !VALID_QUARTER_VALUES.includes(periodicDurationValue);
      if (shouldDefaultToQuarter) {
        setValue?.(
          "periodic_duration" as unknown as Path<T>,
          "1" as T[Path<T>],
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshPeriod, setValue, periodicDurationValue]);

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
      const centerYear = new Date().getFullYear();

      const year = Number.isFinite(centerYear)
        ? centerYear
        : new Date().getFullYear();

      return getYearOptions(year);
    }
    return [];
  }, [refreshPeriod, locale]);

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
