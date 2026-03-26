"use client";

import { isAuthorized } from "@/auth";
import { useAuthStore } from "@/stores";
import { Button, Chip } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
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
  const { locale, lang } = useI18n();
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
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold text-brand-steel">
            {localize({ key: "name", lang, object: role })}
          </h1>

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

        <p>{role?.description ?? "—"}</p>
      </HeroCard>
    </Fragment>
  );
}
