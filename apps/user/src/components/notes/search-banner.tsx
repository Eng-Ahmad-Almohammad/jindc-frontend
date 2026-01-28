"use client";

import { useGetCategories } from "@/hooks";
import { Button, DatePicker, Input, Select, SelectItem } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { Category } from "@workspace/types";
import { RotateCcw, Search } from "lucide-react";
import React, { useState } from "react";

export type SearchItems = {
  textSearch: string;
  typeSearch: string;
  statusSearch: string;
  fromDate: React.ComponentProps<typeof DatePicker>["value"];
  toDate: React.ComponentProps<typeof DatePicker>["value"];
};

export function SearchBanner({
  onSearch,
}: {
  onSearch: (items: SearchItems) => void;
}) {
  const { data: categoriesData } = useGetCategories();
  const categories = categoriesData?.data || [];
  const { locale, lang } = useI18n();
  const { search, status } = locale.user.noteManagement;

  const [searchItems, setSearchItems] = useState<SearchItems>({
    textSearch: "",
    typeSearch: "",
    statusSearch: "",
    fromDate: null,
    toDate: null,
  });

  const statuses = [
    { value: "open", label: status.open },
    { value: "closed", label: status.closed },
  ];

  const handleSearch = () => {
    onSearch(searchItems);
  };
  const handleReset = () => {
    const resetItems: SearchItems = {
      textSearch: "",
      typeSearch: "",
      statusSearch: "",
      fromDate: null,
      toDate: null,
    };
    setSearchItems(resetItems);
    onSearch(resetItems); // Call API with reset values
  };
  return (
    <div className=" p-4 flex items-end gap-4">
      <Input
        type="text"
        variant="bordered"
        labelPlacement="outside-top"
        label={search.textSearch}
        placeholder={search.textSearch}
        className="w-full"
        value={searchItems.textSearch}
        onValueChange={(value) =>
          setSearchItems((prev) => ({ ...prev, textSearch: value }))
        }
      />
      <Select
        labelPlacement="outside-top"
        variant="bordered"
        label={search.typeSearch}
        placeholder={search.typeSearch}
        className="w-full"
        selectedKeys={
          searchItems.typeSearch ? [String(searchItems.typeSearch)] : []
        }
        onSelectionChange={(keys) => {
          const selectedValue = Array.from(keys)[0] as string;
          setSearchItems((prev) => ({
            ...prev,
            typeSearch: selectedValue || "",
          }));
        }}
      >
        <>
          <SelectItem key=""></SelectItem>

          {categories?.map((category: Category) => (
            <SelectItem key={String(category.id)}>
              {localize({ key: "name", lang, object: category })}
            </SelectItem>
          )) || []}
        </>
      </Select>
      <Select
        labelPlacement="outside-top"
        variant="bordered"
        label={search.statusSearch}
        placeholder={search.statusSearch}
        className="w-full"
        selectedKeys={
          searchItems.statusSearch ? [searchItems.statusSearch] : []
        }
        onSelectionChange={(keys) => {
          const selectedValue = Array.from(keys)[0] as string;
          setSearchItems((prev) => ({
            ...prev,
            statusSearch: selectedValue || "",
          }));
        }}
      >
        <>
          <SelectItem key=""></SelectItem>

          {statuses.map((status) => (
            <SelectItem key={status.value}>{status.label}</SelectItem>
          ))}
        </>
      </Select>
      <DatePicker
        labelPlacement="outside-top"
        variant="bordered"
        label={search.fromDateSearch}
        className="w-full"
        value={searchItems.fromDate}
        maxValue={searchItems.toDate} // هنا نمنع اختيار تاريخ قبل toDate
        onChange={(date) => {
          setSearchItems((prev) => ({ ...prev, fromDate: date }));
        }}
      />
      <DatePicker
        labelPlacement="outside-top"
        variant="bordered"
        label={search.toDateSearch}
        className="w-full"
        value={searchItems.toDate}
        minValue={searchItems.fromDate} // هنا نمنع اختيار تاريخ قبل fromDate
        onChange={(date) => {
          setSearchItems((prev) => ({ ...prev, toDate: date }));
        }}
      />
      <div className="flex items-center gap-2">
        <Button
          color="primary"
          size="md"
          onPress={handleSearch}
          startContent={<Search className="size-5" />}
          isIconOnly
        ></Button>
        <Button
          color="danger"
          size="md"
          onPress={handleReset}
          startContent={<RotateCcw className="size-5" />}
          isIconOnly
        ></Button>
      </div>
    </div>
  );
}
