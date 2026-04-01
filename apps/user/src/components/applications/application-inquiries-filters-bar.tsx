"use client";

import { Filter } from "@js-empire/emperor-ui";
import { parseDateValueFromString } from "@workspace/ui";
import React from "react";

type ApplicationStateOption = { key: string; label: string };

type ParsedDate = ReturnType<typeof parseDateValueFromString>;

export function ApplicationInquiriesFiltersBar({
  applicationStateOptions,
  searchLabel,
  searchPlaceholder,
  applicationStateLabel,
  fromDateLabel,
  endDateLabel,
  endDateValue,
  fromDateValue,
}: {
  applicationStateOptions: ApplicationStateOption[];
  searchLabel: string;
  searchPlaceholder: string;
  applicationStateLabel: string;
  fromDateLabel: string;
  endDateLabel: string;
  endDateValue: ParsedDate;
  fromDateValue: ParsedDate;
}) {
  return (
    <section className="flex flex-wrap items-end gap-4 mb-4">
      <Filter
        type="search"
        paramKey="search"
        className="min-w-[200px]"
        searchProps={{
          label: searchLabel,
          placeholder: searchPlaceholder,
          size: "sm",
        }}
      />

      <Filter
        type="select"
        paramKey="application_state"
        options={applicationStateOptions}
        className="w-fit"
        selectProps={{
          size: "sm",
          className: "max-w-[200px]",
          label: applicationStateLabel,
          placeholder: applicationStateLabel,
        }}
      />

      <Filter
        type="date"
        paramKey="from_date"
        className="min-w-[160px]"
        dateProps={{
          label: fromDateLabel,
          size: "sm",
          maxValue: endDateValue,
        }}
      />

      <Filter
        type="date"
        paramKey="end_date"
        className="min-w-[160px]"
        dateProps={{
          label: endDateLabel,
          size: "sm",
          minValue: fromDateValue,
        }}
      />
    </section>
  );
}
