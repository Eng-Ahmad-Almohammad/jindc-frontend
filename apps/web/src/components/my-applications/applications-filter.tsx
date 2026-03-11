"use client";

import { Filter } from "@js-empire/emperor-ui";
import { useI18n } from "@workspace/i18n";
import React from "react";

export function ApplicationsFilter() {
  const { locale } = useI18n();
  const { search, searchPlaceholder, fromDate, toDate } =
    locale.web.applications.myApplications;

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
        }}
      />
      <Filter
        type="date"
        paramKey="to_date"
        className="min-w-[160px]"
        dateProps={{
          label: toDate,
          size: "sm",
        }}
      />
    </div>
  );
}
