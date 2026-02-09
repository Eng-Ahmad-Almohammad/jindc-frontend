"use client";

import { useGetRoles } from "@/hooks";
import { Card, CardBody, Input, Select, SelectItem } from "@heroui/react";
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

  const { data: roles, isPending: isRolesPending } = useGetRoles();

  const { hero, filters } = locale.user.usersSettings;

  const roleIds = searchParams.get("roles")?.split(",").filter(Boolean) ?? [];

  useEffect(() => {
    appendQueryString({
      search: debouncedSearchValue || undefined,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchValue]);

  const handleRolesChange = (keys: string[]) => {
    const selected = Array.from(keys).filter((k) => k !== "all");
    appendQueryString({
      roles: selected.length ? selected.join(",") : undefined,
    });
  };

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

        <Select
          label={filters.roles}
          size="sm"
          labelPlacement="outside"
          className="max-w-[200px]"
          selectionMode="multiple"
          selectedKeys={roleIds.length ? roleIds : []}
          onSelectionChange={(keys) =>
            handleRolesChange(Array.from(keys) as string[])
          }
          isDisabled={isRolesPending}
          isLoading={isRolesPending}
        >
          {(roles?.data?.results || [])?.map(({ id, name, description }) => (
            <SelectItem key={id} className="flex flex-col gap-1">
              <p className="text-sm font-medium">{name}</p>
              <p className="text-xs text-gray-500">{description}</p>
            </SelectItem>
          ))}
        </Select>
      </CardBody>
    </Card>
  );
}
