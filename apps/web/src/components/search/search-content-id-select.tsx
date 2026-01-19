/* eslint-disable no-unsafe-optional-chaining */
"use client";

import { useGetSearchHelper, useGetTreeRange } from "@/hooks";
import {
  Select,
  SelectItem,
  SelectProps,
  SharedSelection,
  Skeleton,
} from "@heroui/react";
import { PreservedKeys } from "@workspace/constants";
import { useSearchParamsHandler } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";
import React, { useMemo } from "react";

export function SearchContentIdSelect({
  classNames,
}: Omit<SelectProps, "children">) {
  const { locale, lang } = useI18n();
  const { searchContentId } = useGetSearchHelper();
  const { appendQueryString, removeSearchParam } = useSearchParamsHandler();
  const { data, isPending } = useGetTreeRange({ from: 1, to: 2 });

  const topics = useMemo(
    () => (Array.isArray(data?.data) ? data?.data : []) as Topic[],
    [data],
  );

  const { searchPage } = locale.common.global.search;

  const searchItems: {
    id: string;
    label: string;
    isSection?: boolean;
  }[] = useMemo(() => {
    const items = [
      {
        id: "all",
        label: searchPage?.filters?.all,
        isSection: true,
      },
    ];

    const topicItems = topics?.flatMap(({ id, ...item }) => [
      {
        id: id || "",
        label: localize({ object: item, lang, key: "name" }) || "",
        isSection: true,
      },
      ...(item?.sections || item?.children_hierarchy || [])?.map(
        ({ id: sectionId, ...section }) => ({
          id: sectionId || "",
          label: localize({ object: section, lang, key: "name" }) || "",
        }),
      ),
    ]);

    return [...items, ...topicItems];
  }, [searchPage?.filters?.all, topics, lang]);

  if (isPending) {
    return <Skeleton className="w-32 h-6 rounded-lg" />;
  }

  return (
    <Select
      size="sm"
      selectionMode="multiple"
      defaultSelectedKeys={["all"]}
      selectedKeys={searchContentId ? searchContentId?.split(",") : ["all"]}
      onSelectionChange={(keys: SharedSelection) => {
        const array = [...keys] as string[];
        const newValue = array?.filter((key) => key !== "all")?.join(",");

        if (array[array?.length - 1] === "all") {
          return appendQueryString({
            [PreservedKeys.SEARCH_CONTENT_ID_QUERY]: "all",
          });
        }

        if (newValue) {
          appendQueryString({
            [PreservedKeys.SEARCH_CONTENT_ID_QUERY]: newValue as string,
          });
        } else {
          removeSearchParam(PreservedKeys.SEARCH_CONTENT_ID_QUERY);
        }
      }}
      classNames={{
        base: "w-fit",
        trigger: "w-full",
        mainWrapper: "w-32",
        popoverContent: "w-80",
        listbox: "w-full",
        listboxWrapper: "w-full",
        ...classNames,
      }}
    >
      {searchItems?.map(({ id, label, isSection }) => (
        <SelectItem
          key={id}
          aria-label={label}
          aria-selected={isSection}
          classNames={{
            base: isSection ? "text-orange-1" : "",
            title: isSection ? "font-bold" : "",
          }}
        >
          {label}
        </SelectItem>
      ))}
    </Select>
  );
}
