"use client";

import { isAuthorized } from "@/auth";
import { AssignRolesModal } from "@/components";
import { useGetUserDetails } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Button, Divider, Skeleton } from "@heroui/react";
import { useDisclosure } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { HeroCard, UnauthorizedAlert } from "@workspace/ui";
import { useParams } from "next/navigation";
import React, { useMemo } from "react";

export function UserDetailsPage() {
  const params = useParams();
  const { permissionsMatrix } = useAuthStore();
  const userId = params.userId as string;

  const { data: user, isPending } = useGetUserDetails({ userId });
  const { locale, lang } = useI18n();
  const assignRolesDisclosure = useDisclosure();
  const { userDetails } = locale.user.usersSettings;

  const { permissionsByRole, roles } = useMemo(() => {
    const permissionsByRole =
      user?.data?.effective_permissions?.reduce<
        Record<string, { code: string; description: string }[]>
      >((acc, permission) => {
        const permissionData = {
          code: permission?.code ?? "",
          description:
            localize({ key: "description", lang, object: permission }) ?? "",
        };

        const sources = permission?.source?.length
          ? permission.source
          : [userDetails.systemAdmin];

        sources.forEach((source) => {
          if (!acc[source]) acc[source] = [];
          acc[source].push(permissionData);
        });

        return acc;
      }, {}) || {};

    return { permissionsByRole, roles: user?.data?.roles ?? [] };
  }, [user, lang, userDetails]);

  const hasPermissions = Object.keys(permissionsByRole).length > 0;
  const hasRoles = roles.length > 0;

  const { canAssignRoles, canReadPermissions, canReadUsers } = useMemo(
    () => ({
      canAssignRoles: isAuthorized({
        permissions: ["identity.user_role.write_user_role"],
        permissionsMatrix,
      }),
      canReadPermissions: isAuthorized({
        permissions: ["identity.permission.read_permission"],
        permissionsMatrix,
      }),
      canReadUsers: isAuthorized({
        permissions: ["identity.user.read_user"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  if (isPending) {
    return (
      <div className="flex flex-col gap-4 p-5">
        <Skeleton className="h-8 w-64 rounded" />
        <Skeleton className="h-40 rounded-lg" />
        <Skeleton className="h-32 rounded-lg" />
      </div>
    );
  }

  if (!user?.data) {
    return (
      <div className="p-5">
        <p className="text-default-500">User not found</p>
      </div>
    );
  }

  if (!canReadUsers) {
    return <UnauthorizedAlert />;
  }

  return (
    <div className="flex flex-col gap-4">
      <HeroCard
        endContent={
          canAssignRoles && (
            <Button
              size="sm"
              color="primary"
              onPress={assignRolesDisclosure.onOpen}
            >
              {userDetails.assignRoles}
            </Button>
          )
        }
      >
        <h1 className="text-xl font-bold text-brand-steel">
          {userDetails.title}
        </h1>

        <div className="grid gap-2 mt-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-default-500">
              {userDetails.fullName}:
            </span>
            {user?.data?.full_name ?? ""}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-default-500">
              {userDetails.email}:
            </span>
            {user?.data?.email ?? ""}
          </div>
        </div>
      </HeroCard>

      {canReadPermissions && (
        <>
          <h2 className="text-lg font-bold">{userDetails.permissionsByRole}</h2>

          {!hasPermissions && (
            <p className="text-default-500">{userDetails.noPermissions}</p>
          )}

          {hasPermissions && (
            <div className="flex flex-col gap-4">
              {Object.entries(permissionsByRole).map(
                ([roleName, permissions]) => (
                  <div key={roleName} className="p-4">
                    <h3 className="mb-2 font-semibold">{roleName}</h3>

                    <ul className="flex flex-col gap-1 list-disc list-inside">
                      {permissions.map((p) => (
                        <li key={p?.code} className="text-sm">
                          {p?.description || p?.code}
                        </li>
                      ))}
                    </ul>
                  </div>
                ),
              )}
            </div>
          )}

          <Divider />

          <h2 className="text-lg font-bold">{userDetails.roles}</h2>

          {!hasRoles && (
            <p className="text-default-500">{userDetails.noRoles}</p>
          )}

          {roles?.length > 0 && (
            <ul className="flex flex-col gap-1 list-disc list-inside">
              {roles?.map((role) => (
                <li key={role?.id} className="text-sm">
                  {localize({ key: "name", lang, object: role })}
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      <AssignRolesModal
        isOpen={assignRolesDisclosure.isOpen}
        onOpenChange={assignRolesDisclosure.onOpenChange}
        userId={user?.data?.id ?? ""}
        currentRoleIds={user?.data?.roles?.map((role) => role?.id ?? "") ?? []}
      />
    </div>
  );
}
