"use client";

import {
  AssignPermissionsModal,
  RoleFormModal,
  RolesHero,
  UsersTabsNavigator,
} from "@/components";
import { useGetRoleDetails } from "@/hooks";
import { Button, Divider, Skeleton } from "@heroui/react";
import { useDisclosure } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import { useParams } from "next/navigation";
import React, { useState } from "react";

export function RoleDetailsPage() {
  const params = useParams();
  const roleId = params.roleId as string;

  const { data: role, isPending } = useGetRoleDetails({ roleId });
  const { locale, lang } = useI18n();
  const { push } = useCustomRouter();
  const assignPermissionsDisclosure = useDisclosure();
  const editRoleDisclosure = useDisclosure();
  const [editingRole, setEditingRole] = useState(role?.data ?? null);

  const { roleDetails } = locale.user.usersSettings;
  const { home } = locale.common.global.breadcrumbs;
  const { filters } = locale.user.usersSettings;

  const permissionIds =
    role?.data?.permissions?.map((p) => p?.id).filter(Boolean) ?? [];

  const hasPermissions = role?.data?.permissions?.length ?? 0 > 0;
  const hasUsers = !!role?.data?.users && role?.data?.users?.length > 0;

  const crumbs = [
    { route: UserRoutes.HOME_PAGE, title: home },
    {
      route: UserRoutes.ROLES_SETTINGS_PAGE,
      title: filters?.roles,
    },
    {
      route: UserRoutes.ROLE_DETAILS_PAGE,
      title: roleDetails?.title,
    },
  ];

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
      <BreadcrumbsComponent crumbs={crumbs} />
      <Divider />
      <UsersTabsNavigator />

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
          {role?.data?.permissions?.map((permission) => (
            <li key={permission?.id} className="text-sm">
              {localize({ key: "description", lang, object: permission }) ||
                permission?.code}
            </li>
          ))}
        </ul>
      )}

      <h2 className="text-lg font-bold">{roleDetails.users}</h2>
      {!hasUsers && <p className="text-default-500">{roleDetails.noUsers}</p>}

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
