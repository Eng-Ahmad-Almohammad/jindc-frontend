"use client";

import { isAuthorized } from "@/auth/is-authorized";
import { BulkAssignRoleSection, UsersSearchCard } from "@/components";
import { UserCard } from "@/components/users/user-card";
import { useGetUsers } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Skeleton } from "@heroui/react";
import { UserRoutes, paginationLimit } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";

export function UsersListings({ canReadUsers }: { canReadUsers: boolean }) {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { permissionsMatrix } = useAuthStore();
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
  const [isSelectionMode, setIsSelectionMode] = useState(false);

  const { canAssignRoles } = useMemo(
    () => ({
      canAssignRoles: isAuthorized({
        permissions: ["identity.user_role.write_user_role"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  useEffect(() => {
    if (selectedUserIds.size === 0) {
      setIsSelectionMode(false);
    }
  }, [selectedUserIds.size]);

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

  if (!canReadUsers) {
    push({
      href: UserRoutes.HOME_PAGE,
    });

    return null;
  }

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

  const exitSelectionMode = () => {
    setIsSelectionMode(false);
    setSelectedUserIds(new Set());
  };

  return (
    <div className="flex flex-col gap-4 relative">
      <UsersSearchCard />

      {canAssignRoles && (
        <BulkAssignRoleSection
          selectedUserIds={Array.from(selectedUserIds)}
          onSuccess={clearSelection}
          handleSelectAll={handleSelectAll}
          usersCount={users?.data?.results?.length || 0}
          isSelectionMode={isSelectionMode}
          onEnterSelectionMode={() => setIsSelectionMode(true)}
          onExitSelectionMode={exitSelectionMode}
        />
      )}

      <menu className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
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
              isSelectionMode={isSelectionMode}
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
