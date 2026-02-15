"use client";

import { isAuthorized } from "@/auth";
import { AssignPermissionsModal, RoleFormModal, RolesHero } from "@/components";
import { useGetRoleDetails } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Button, Skeleton } from "@heroui/react";
import { useDisclosure } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { useParams } from "next/navigation";
import React, { useMemo, useState } from "react";

export function RoleDetailsPage({ canReadRoles }: { canReadRoles: boolean }) {
  const params = useParams();
  const { permissionsMatrix } = useAuthStore();
  const roleId = params.roleId as string;

  const { data: role, isPending } = useGetRoleDetails({ roleId });
  const { locale, lang } = useI18n();
  const { push } = useCustomRouter();
  const assignPermissionsDisclosure = useDisclosure();
  const editRoleDisclosure = useDisclosure();
  const [editingRole, setEditingRole] = useState(role?.data ?? null);

  const { roleDetails } = locale.user.usersSettings;

  const permissionIds =
    role?.data?.permissions?.map((p) => p?.id).filter(Boolean) ?? [];

  const hasPermissions = (role?.data?.permissions?.length ?? 0) > 0;
  const hasUsers = !!role?.data?.users && role?.data?.users?.length > 0;

  const { canViewUsers } = useMemo(
    () => ({
      canViewUsers: isAuthorized({
        permissions: ["identity.user.read_user"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  if (!canReadRoles) {
    push({
      href: UserRoutes.HOME_PAGE,
    });

    return (
      <div className="flex flex-col gap-4 p-5">
        <Skeleton className="h-8 w-64 rounded" />
        <Skeleton className="h-40 rounded-lg" />
        <Skeleton className="h-32 rounded-lg" />
      </div>
    );
  }

  if (isPending) {
    return (
      <div className="flex flex-col gap-4 p-5">
        <Skeleton className="h-8 w-64 rounded" />
        <Skeleton className="h-40 rounded-lg" />
        <Skeleton className="h-32 rounded-lg" />
      </div>
    );
  }

  if (!role?.data) {
    return (
      <div className="p-5">
        <p className="text-default-500">Role not found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <RolesHero
        role={role?.data ?? null}
        editRoleOnOpen={() => editRoleDisclosure.onOpen()}
        assignPermissionsOnOpen={() => assignPermissionsDisclosure.onOpen()}
        setEditingRole={setEditingRole}
      />

      <h2 className="text-lg font-bold">{roleDetails.permissions}</h2>

      {!hasPermissions && (
        <p className="text-default-500">{roleDetails.noPermissions}</p>
      )}

      {hasPermissions && (
        <ul className="flex flex-col gap-2 list-disc list-inside">
          {hasPermissions &&
            role?.data?.permissions?.map((permission) => (
              <li key={permission?.id} className="text-sm">
                {localize({ key: "description", lang, object: permission }) ||
                  permission?.code}
              </li>
            ))}
        </ul>
      )}

      {canViewUsers && (
        <>
          <h2 className="text-lg font-bold">{roleDetails.users}</h2>
          {!hasUsers && (
            <p className="text-default-500">{roleDetails.noUsers}</p>
          )}

          {hasUsers && (
            <div className="flex flex-col gap-2">
              {role.data.users?.map((user) => (
                <Button
                  key={user?.id}
                  variant="flat"
                  className="justify-start"
                  onPress={() =>
                    push({
                      href: UserRoutes.USER_DETAILS_PAGE.replace(
                        "USER_ID",
                        user?.id ?? "",
                      ),
                    })
                  }
                >
                  {user?.full_name ?? user?.email ?? user?.id}
                </Button>
              ))}
            </div>
          )}
        </>
      )}

      <AssignPermissionsModal
        isOpen={assignPermissionsDisclosure.isOpen}
        onOpenChange={assignPermissionsDisclosure.onOpenChange}
        roleId={roleId}
        currentPermissionIds={permissionIds as string[]}
      />

      <RoleFormModal
        isOpen={editRoleDisclosure.isOpen}
        onOpenChange={editRoleDisclosure.onOpenChange}
        role={editingRole ?? undefined}
        action="update"
      />
    </div>
  );
}
