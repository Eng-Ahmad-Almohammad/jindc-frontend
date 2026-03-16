"use client";

import { localize, useI18n } from "@workspace/i18n";
import { ContentDetail } from "@workspace/types";
import { KpiCard } from "@workspace/ui";
import {
  getCurrentPeriod,
  getLucideIconComponent,
  getPreviousPeriod,
} from "@workspace/utils";
import { Info } from "lucide-react";
import React, { useMemo } from "react";

export function KpiViewer({ kpi }: { kpi: ContentDetail }) {
  console.log("kpi", kpi);
  const { lang } = useI18n();

  const getCurrentPeriodValue = useMemo(
    () =>
      (
        period?: string | null,
        {
          currentYear,
          currentQuarter,
        }: { currentYear?: string; currentQuarter?: string } = {},
      ) => {
        if (!period) return "";
        return getCurrentPeriod(period, lang, {
          currentYear,
          currentQuarter,
        });
      },
    [lang],
  );

  const getPreviousPeriodValue = useMemo(
    () =>
      (
        period?: string | null,
        {
          currentYear,
          currentQuarter,
        }: { currentYear?: string; currentQuarter?: string } = {},
      ) => {
        if (!period) return "";
        return getPreviousPeriod(period, lang, {
          currentYear,
          currentQuarter,
        });
      },
    [lang],
  );
  const Icon = getLucideIconComponent(kpi.icon) || Info;

  return (
    <div>
      <KpiCard
        title={localize({ object: kpi, key: "name", lang })}
        icon={
          <Icon
            className="size-6 shrink-0 "
            style={{
              color: kpi?.icon_color ?? "#6b7280",
            }}
          />
        }
        currentValue={
          kpi.current_value != null
            ? Number(kpi.current_value.toString())
            : undefined
        }
        previousValue={
          kpi.previous_value != null
            ? Number(kpi.previous_value.toString())
            : undefined
        }
        change={
          kpi.previous_value != null && kpi.current_value != null
            ? Number(kpi.previous_value.toString()) -
              Number(kpi.current_value.toString())
            : undefined
        }
        unit={localize({ object: kpi, key: "unit", lang })}
        currentPeriodLabel={getCurrentPeriodValue(kpi.refresh_period, {
          currentYear: kpi.current_year ?? undefined,
          currentQuarter: kpi.current_quarter ?? undefined,
        })}
        previousPeriodLabel={getPreviousPeriodValue(kpi.refresh_period, {
          currentYear: kpi.current_year ?? undefined,
          currentQuarter: kpi.current_quarter ?? undefined,
        })}
      />
    </div>
  );
}
