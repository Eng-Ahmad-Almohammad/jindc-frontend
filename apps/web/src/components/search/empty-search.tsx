"use client";
import { Card, CardBody } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Search as SearchIcon } from "lucide-react";
import React from "react";

export function EmptySearch({ query }: { query: string }) {
  const { locale } = useI18n();

  const { noResultsSuggestionDescription, noResults } =
    locale.common.global.search.searchPage;

  return (
    <Card className="bg-gray-50 border-gray-200">
      <CardBody className="flex flex-col items-center justify-center py-16">
        <SearchIcon className="size-16 text-gray-400 mb-4" />

        <p className="text-gray-700 text-lg md:text-xl font-semibold mb-2">
          {noResults} &quot;{query}&quot;
        </p>

        <p className="text-gray-500 text-sm md:text-base text-center max-w-md">
          {noResultsSuggestionDescription}
        </p>
      </CardBody>
    </Card>
  );
}
