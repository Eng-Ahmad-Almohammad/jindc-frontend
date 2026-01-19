"use client";

import { DatePicker, Input, Select, SelectItem } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import React from "react";

export function SearchBanner() {
  const { locale } = useI18n();
  const { textSearch, typeSearch, fromDateSearch, toDateSearch, statusSearch } =
    locale.user.noteManagement.search;
  const types = [
    { value: "suggestion", label: "Suggestion" },
    { value: "technical_error", label: "Technical Error" },
    { value: "inaccurate_data", label: "Inaccurate Data" },
  ];
  const statuses = [
    { value: "open", label: "Open" },
    { value: "closed", label: "Closed" },
  ];
  return (
    <div className=" p-4 grid grid-cols-1 md:grid-cols-5 gap-4">
      <Input
        type="text"
        variant="bordered"
        labelPlacement="outside-top"
        label={textSearch}
        placeholder={textSearch}
        className="w-full"
      />
      <Select
        labelPlacement="outside-top"
        variant="bordered"
        label={typeSearch}
        placeholder={typeSearch}
        className="w-full"
      >
        {types.map((type) => (
          <SelectItem key={type.value}>{type.label}</SelectItem>
        ))}
      </Select>
      <Select
        labelPlacement="outside-top"
        variant="bordered"
        label={statusSearch}
        placeholder={statusSearch}
        className="w-full"
      >
        {statuses.map((status) => (
          <SelectItem key={status.value}>{status.label}</SelectItem>
        ))}
      </Select>
      <DatePicker
        labelPlacement="outside-top"
        variant="bordered"
        label={fromDateSearch}
        className="w-full"
      />
      <DatePicker
        labelPlacement="outside-top"
        variant="bordered"
        label={toDateSearch}
        className="w-full"
      />
    </div>
  );
}
