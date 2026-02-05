"use client";
import { Button, Input, Select, SelectItem } from "@heroui/react";
import { useGetTopics } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { Search, X } from "lucide-react";
import React, { useEffect, useRef } from "react";

export type EventFilters = {
  search?: string;
  topic?: string;
  section?: string;
  recurrence?: string;
};

export function SearchEvent({
  lang,
  onFiltersChange,
  baseBackendApi,
}: {
  lang: "ar" | "en";
  onFiltersChange: (filters: EventFilters) => void;
  baseBackendApi: string;
}) {
  const [filterText, setFilterText] = React.useState<string>("");
  const [selectedTopicId, setSelectedTopicId] = React.useState<string>("");
  const { locale } = useI18n();
  const { placeholder } = locale.common.global.search;
  // Fetch topics for the filter dropdown
  const { data: topicsResponse } = useGetTopics({
    BASE_BACKEND_API: baseBackendApi,
  });
  const topics = topicsResponse?.data ?? [];

  // Debounce search text to avoid too many API calls
  const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Notify parent when filters change - debounce search text
  useEffect(() => {
    // Clear previous timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // Debounce search text changes
    searchTimeoutRef.current = setTimeout(
      () => {
        onFiltersChange({
          search: filterText || undefined,
          topic: selectedTopicId || undefined,
        });
      },
      filterText ? 500 : 0,
    ); // 500ms debounce for text, immediate for clearing

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [filterText, selectedTopicId, onFiltersChange]);

  // Handle topic change - update state and trigger filter change
  const handleTopicChange = (topicId: string) => {
    setSelectedTopicId(topicId);
    // The useEffect will handle the filter change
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
          placeholder={lang === "ar" ? "جميع المواضيع" : "All Topics"}
          selectedKeys={selectedTopicId ? [selectedTopicId] : []}
          onSelectionChange={(keys) => {
            const selected = Array.from(keys)[0] as string;
            handleTopicChange(selected || "");
          }}
          className="min-w-[180px] max-w-[260px]"
          size="sm"
          selectionMode="single"
          classNames={{
            trigger: "h-9 min-h-9",
          }}
        >
          {topics.map((topic) => (
            <SelectItem key={topic.id || ""}>
              {lang === "ar" ? topic.name_ar : topic.name_en}
            </SelectItem>
          ))}
        </Select>
        {selectedTopicId && (
          <Button
            isIconOnly
            size="sm"
            variant="light"
            onPress={() => handleTopicChange("")}
            className="min-w-9 h-9"
            aria-label={lang === "ar" ? "إزالة التصفية" : "Clear filter"}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
