"use client";

import { Filter } from "@js-empire/emperor-ui";
import React from "react";

type ApplicationStateOption = { key: string; label: string };

export function ApplicationInquiriesFiltersBar({
  serviceNameOptions,
  searchLabel,
  searchPlaceholder,
  serviceNameLabel,
}: {
  serviceNameOptions: ApplicationStateOption[];
  searchLabel: string;
  searchPlaceholder: string;
  serviceNameLabel: string;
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
        paramKey="service_name"
        options={serviceNameOptions}
        className="w-fit"
        selectProps={{
          size: "sm",
          className: "max-w-[220px]",
          label: serviceNameLabel,
          placeholder: serviceNameLabel,
        }}
      />
    </section>
  );
}
