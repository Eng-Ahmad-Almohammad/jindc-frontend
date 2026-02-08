"use client";

import { Button, Input, Select, SelectItem } from "@heroui/react";
import { useGetTopics } from "@workspace/hooks";
import { LangKey, localize, useI18n } from "@workspace/i18n";
import { Search, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

import type { EventFilters } from "./calendar-types";

const DEBOUNCE_MS = 500;

export function SearchEvent({
  lang,
  filters: controlledFilters,
  onFiltersChange,
  baseBackendApi,
}: {
  lang: LangKey;
  filters: EventFilters;
  onFiltersChange: (filters: EventFilters) => void;
  baseBackendApi: string;
}) {
  const [filterText, setFilterText] = useState(controlledFilters.search ?? "");
  const [selectedTopicId, setSelectedTopicId] = useState(
    controlledFilters.topic ?? "",
  );
  const { locale } = useI18n();
  const { placeholder } = locale.common.global.search;
  const { allTopics, clearFilter } = locale.common.calender.filters;
  const { data: topicsResponse } = useGetTopics({
    BASE_BACKEND_API: baseBackendApi,
  });
  const topics = topicsResponse?.data ?? [];
  const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onFiltersChangeRef = useRef(onFiltersChange);
  onFiltersChangeRef.current = onFiltersChange;

  // Sync local state from URL when URL-driven filters change (e.g. initial load or back button)
  useEffect(() => {
    setFilterText(controlledFilters.search ?? "");
    setSelectedTopicId(controlledFilters.topic ?? "");
  }, [controlledFilters.search, controlledFilters.topic]);

  // Debounce search and notify parent (updates URL). Only re-run when filter values change.
  useEffect(() => {
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    searchTimeoutRef.current = setTimeout(
      () => {
        onFiltersChangeRef.current({
          search: filterText || undefined,
          topic: selectedTopicId || undefined,
        });
      },
      filterText ? DEBOUNCE_MS : 0,
    );
    return () => {
      if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    };
  }, [filterText, selectedTopicId]);

  const handleTopicChange = (topicId: string) => {
    setSelectedTopicId(topicId);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Input
        type="text"
        placeholder={placeholder}
        variant="bordered"
        value={filterText}
        startContent={<Search className="text-gray-400 h-4 w-4" />}
        onChange={(e) => setFilterText(e.target.value)}
        size="sm"
        className="w-[240px] max-w-full"
        classNames={{
          inputWrapper: "h-9 min-h-9",
        }}
      />
      <div className="flex items-center gap-1">
        <Select
          variant="bordered"
          placeholder={allTopics}
          selectedKeys={selectedTopicId ? [selectedTopicId] : ["__all__"]}
          onSelectionChange={(keys) => {
            const key = keys instanceof Set ? Array.from(keys)[0] : keys;
            const selected = key !== undefined ? String(key) : "";
            handleTopicChange(selected === "__all__" ? "" : selected);
          }}
          className="min-w-[180px] max-w-[260px]"
          size="sm"
          selectionMode="single"
          classNames={{
            trigger: "h-9 min-h-9",
          }}
          disallowEmptySelection={false}
          aria-label={allTopics}
        >
          <>
            <SelectItem key="__all__" textValue={allTopics}>
              {allTopics}
            </SelectItem>
            {topics.map((topic) => (
              <SelectItem key={topic.id || ""}>
                {localize({ lang, key: "name", object: topic })}
              </SelectItem>
            ))}
          </>
        </Select>
        {selectedTopicId && (
          <Button
            isIconOnly
            size="sm"
            variant="light"
            onPress={() => handleTopicChange("")}
            className="min-w-9 h-9"
            aria-label={clearFilter}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
