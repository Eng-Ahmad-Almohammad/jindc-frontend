/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useGetPermissionsTree, useGetRoles } from "@/hooks";
import {
  Card,
  CardBody,
  Checkbox,
  Input,
  Select,
  SelectItem,
  SelectSection,
} from "@heroui/react";
import { useSearchParamsHandler } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Permission } from "@workspace/types";
import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";

export function UsersSearchCard() {
  const { locale, lang } = useI18n();
  const searchParams = useSearchParams();
  const { appendQueryString } = useSearchParamsHandler();

  const [searchValue, setSearchValue] = useState(
    searchParams.get("search") ?? "",
  );
  const [debouncedSearchValue] = useDebounce(searchValue, 500);

  const { data: roles, isPending: isRolesPending } = useGetRoles();
  const { data: permissionsTree, isPending: isPermissionsTreePending } =
    useGetPermissionsTree();

  const { hero, filters } = locale.user.usersSettings;

  const ordering = searchParams.get("ordering") ?? undefined;
  const isActive = searchParams.get("is_active") !== "false";
  const roleIds = searchParams.get("roles")?.split(",").filter(Boolean) ?? [];
  const permissionCodes =
    searchParams.get("permissions")?.split(",").filter(Boolean) ?? [];

  useEffect(() => {
    appendQueryString({
      search: debouncedSearchValue || undefined,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchValue]);

  const handleOrderingChange = (value: string) => {
    appendQueryString({
      ordering: value || undefined,
    });
  };

  const handleIsActiveChange = (checked: boolean) => {
    appendQueryString({
      is_active: checked,
    });
  };

  const handleRolesChange = (keys: string[]) => {
    const selected = Array.from(keys).filter((k) => k !== "all");
    appendQueryString({
      roles: selected.length ? selected.join(",") : undefined,
    });
  };

  const handlePermissionsChange = (keys: string[]) => {
    const selected = Array.from(keys).filter((k) => k !== "all");
    appendQueryString({
      permissions: selected.length ? selected.join(",") : undefined,
    });
  };

  return (
    <Card shadow="sm">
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
          label={filters.sortBy}
          size="sm"
          labelPlacement="outside"
          className="max-w-[200px]"
          selectedKeys={ordering ? [ordering] : ["none"]}
          onSelectionChange={(keys) => {
            const selected = Array.from(keys)[0] as string;
            handleOrderingChange(
              selected && selected !== "none" ? selected : "",
            );
          }}
        >
          <SelectItem key="full_name" textValue={filters.sortByName}>
            {filters.sortByName}
          </SelectItem>
        </Select>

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

        <Select
          label={filters.permissions}
          size="sm"
          className="max-w-[240px]"
          labelPlacement="outside"
          selectionMode="multiple"
          selectedKeys={permissionCodes.length ? permissionCodes : []}
          onSelectionChange={(keys) =>
            handlePermissionsChange(Array.from(keys) as string[])
          }
          isDisabled={isPermissionsTreePending}
          isLoading={isPermissionsTreePending}
        >
          {Object.entries(permissionsTree?.data || {})?.map(([app, model]) => (
            <SelectSection key={app} title={app}>
              {Object.entries(model || {}).map(([_modelKey, actionModel]) => {
                const permission = (Object.values(actionModel || {})?.[0] ||
                  {}) as Partial<Permission>;

                return (
                  <SelectItem
                    key={permission?.id}
                    className="flex flex-col gap-1"
                  >
                    <p className="text-sm font-medium">
                      {localize({
                        key: "description",
                        lang,
                        object: permission,
                      })}
                    </p>
                  </SelectItem>
                );
              })}
            </SelectSection>
          ))}
        </Select>

        <Checkbox isSelected={isActive} onValueChange={handleIsActiveChange}>
          {filters.isActive}
        </Checkbox>
      </CardBody>
    </Card>
  );
}
