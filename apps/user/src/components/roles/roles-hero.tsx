"use client";

import { isAuthorized } from "@/auth";
import { useAuthStore } from "@/stores";
import { Button, Chip } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Role } from "@workspace/types";
import { HeroCard } from "@workspace/ui";
import React, { Fragment, useMemo } from "react";

export function RolesHero({
  role,
  editRoleOnOpen,
  assignPermissionsOnOpen,
  setEditingRole,
}: {
  role?: Role | null;
  editRoleOnOpen: () => void;
  assignPermissionsOnOpen: () => void;
  setEditingRole: (role: Role | null) => void;
}) {
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();

  const { rolesSettings } = locale.user.usersSettings;
  const { roleDetails } = locale.user.usersSettings;

  const { canWriteRoles, canAssignPermissions } = useMemo(
    () => ({
      canWriteRoles: isAuthorized({
        permissions: ["identity.role.write_role"],
        permissionsMatrix,
      }),
      canAssignPermissions: isAuthorized({
        permissions: ["identity.role_permission.write_role_permission"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  return (
    <Fragment>
      <HeroCard
        endContent={
          <div className="flex gap-2">
            {canWriteRoles && (
              <Button
                size="sm"
                variant="flat"
                color="warning"
                onPress={() => {
                  setEditingRole(role ?? null);
                  editRoleOnOpen();
                }}
              >
                {locale.common.global.buttons.edit}
              </Button>
            )}

            {canAssignPermissions && (
              <Button
                size="sm"
                color="primary"
                onPress={assignPermissionsOnOpen}
              >
                {roleDetails.assignPermissions}
              </Button>
            )}
          </div>
        }
      >
        <h1 className="text-xl font-bold text-brand-steel">
          {roleDetails.title}
        </h1>

        <div className="grid gap-4 mt-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-default-500">
              {roleDetails.name}:
            </span>
            {role?.name ?? ""}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-default-500">
              {roleDetails.description}:
            </span>
            {role?.description ?? "—"}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-default-500">
              {roleDetails.status}:
            </span>

            <Chip
              color={role?.is_active ? "success" : "default"}
              variant="flat"
              size="sm"
            >
              {role?.is_active
                ? rolesSettings.roleCard.active
                : rolesSettings.roleCard.inactive}
            </Chip>
          </div>
        </div>
      </HeroCard>
    </Fragment>
  );
}
