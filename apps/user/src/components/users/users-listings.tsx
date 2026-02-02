"use client";

import { BulkAssignRoleSection, UsersSearchCard } from "@/components";
import { UserCard } from "@/components/users/user-card";
import { useGetUsers } from "@/hooks";
import { Skeleton } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { useSearchParams } from "next/navigation";
import React, { useState } from "react";

export function UsersListings() {
  const { locale } = useI18n();
  const searchParams = useSearchParams();

  const search = searchParams.get("search") ?? undefined;
  const ordering = searchParams.get("ordering") ?? undefined;
  const isActive = searchParams.get("is_active") !== "false";
  const roleIds = searchParams.get("roles")?.split(",").filter(Boolean);
  const permissionCodes = searchParams
    .get("permissions")
    ?.split(",")
    .filter(Boolean);

  const [selectedUserIds, setSelectedUserIds] = useState<Set<string>>(
    new Set(),
  );

  const {
    isPending,
    isRefetching,
    data: users,
  } = useGetUsers({
    search,
    roleIds,
    permissionCodes,
    ordering: ordering || undefined,
    isActive,
  });

  const { empty } = locale.common.global;

  const handleSelectionChange = (userId: string, selected: boolean) => {
    setSelectedUserIds((prev) => {
      const next = new Set(prev);

      if (selected) {
        next.add(userId);
      } else {
        next.delete(userId);
      }
      return next;
    });
  };

  const handleSelectAll = () => {
    if (selectedUserIds.size === users?.data?.results?.length) {
      setSelectedUserIds(new Set());
    } else {
      setSelectedUserIds(
        new Set(users?.data?.results?.map((u) => u.id ?? "") ?? []),
      );
    }
  };

  const clearSelection = () => {
    setSelectedUserIds(new Set());
  };

  return (
    <div className="flex flex-col gap-4 relative">
      <UsersSearchCard />

      {selectedUserIds.size > 0 && (
        <BulkAssignRoleSection
          selectedUserIds={Array.from(selectedUserIds)}
          onSuccess={clearSelection}
          handleSelectAll={handleSelectAll}
          usersCount={users?.data?.results?.length || 0}
        />
      )}

      <menu className="flex flex-col gap-3">
        {(isPending || isRefetching) && (
          <>
            {Array.from({ length: paginationLimit.users }).map((_, index) => (
              <Skeleton key={index} className="min-h-32 rounded-lg" />
            ))}
          </>
        )}

        {!isPending && !isRefetching && users?.data?.results?.length === 0 && (
          <p className="col-span-full mx-auto my-10">{empty?.users}</p>
        )}

        {!isPending &&
          !isRefetching &&
          users?.data?.results?.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              isSelected={selectedUserIds.has(user.id ?? "")}
              onSelectionChange={(selected) =>
                handleSelectionChange(user.id ?? "", selected)
              }
            />
          ))}
      </menu>
    </div>
  );
}
