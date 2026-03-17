"use client";

import { Filter, useFilters } from "@js-empire/emperor-ui";
import { useI18n } from "@workspace/i18n";
import { parseDateValueFromString } from "@workspace/ui";
import React, { useMemo } from "react";

export function ApplicationsFilter() {
  const { locale } = useI18n();
  const { filters } = useFilters<{ from_date?: string; to_date?: string }>();
  const { search, searchPlaceholder, fromDate, toDate } =
    locale.web.applications.myApplications;

  const toDateValue = useMemo(
    () => parseDateValueFromString(filters?.to_date),
    [filters?.to_date],
  );
  const fromDateValue = useMemo(
    () => parseDateValueFromString(filters?.from_date),
    [filters?.from_date],
  );

  return (
    <div className="flex flex-wrap items-end gap-4">
      <Filter
        type="search"
        paramKey="search"
        className="min-w-[200px]"
        searchProps={{
          label: search,
          placeholder: searchPlaceholder,
          size: "sm",
        }}
      />

      <Filter
        type="date"
        paramKey="from_date"
        className="min-w-[160px]"
        dateProps={{
          label: fromDate,
          size: "sm",
          maxValue: toDateValue,
        }}
      />

      <Filter
        type="date"
        paramKey="to_date"
        className="min-w-[160px]"
        dateProps={{
          label: toDate,
          size: "sm",
          minValue: fromDateValue,
        }}
      />
    </div>
  );
}
