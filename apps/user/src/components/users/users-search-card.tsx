"use client";

import { Card, CardBody, Input } from "@heroui/react";
import { useSearchParamsHandler } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";

export function UsersSearchCard({ className }: { className?: string }) {
  const { locale } = useI18n();
  const searchParams = useSearchParams();
  const { appendQueryString } = useSearchParamsHandler();

  const [searchValue, setSearchValue] = useState(
    searchParams.get("search") ?? "",
  );
  const [debouncedSearchValue] = useDebounce(searchValue, 500);

  const { hero, filters } = locale.user.usersSettings;

  useEffect(() => {
    appendQueryString({
      search: debouncedSearchValue || undefined,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchValue]);

  return (
    <Card shadow="sm" className={className}>
      <CardBody className="flex flex-row flex-wrap gap-4 p-4 items-end">
        <Input
          variant="bordered"
          size="sm"
          className="max-w-xs"
          labelPlacement="outside"
          radius="sm"
          placeholder={hero?.searchPlaceholder}
          startContent={<Search className="size-4" />}
          value={searchValue}
          onValueChange={setSearchValue}
          label={filters?.search}
        />
      </CardBody>
    </Card>
  );
}
