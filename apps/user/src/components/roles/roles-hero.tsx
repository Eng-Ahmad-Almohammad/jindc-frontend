"use client";

import { Button, Chip } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Role } from "@workspace/types";
import { HeroCard } from "@workspace/ui";
import React, { Fragment } from "react";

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

  const { rolesSettings } = locale.user.usersSettings;
  const { roleDetails } = locale.user.usersSettings;

  return (
    <Fragment>
      <HeroCard
        endContent={
          <div className="flex gap-2">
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

            <Button size="sm" color="primary" onPress={assignPermissionsOnOpen}>
              {roleDetails.assignPermissions}
            </Button>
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
