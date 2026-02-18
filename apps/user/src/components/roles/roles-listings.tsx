"use client";

import { isAuthorized } from "@/auth";
import { RoleCard, RoleFormModal } from "@/components";
import { useGetRoles } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Button } from "@heroui/react";
import { Skeleton } from "@heroui/react";
import { useDisclosure } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Role } from "@workspace/types";
import { UnauthorizedAlert } from "@workspace/ui";
import React, { useMemo, useState } from "react";

export function RolesListings() {
  const { locale } = useI18n();
  const { data: roles, isPending, isRefetching } = useGetRoles();
  const { permissionsMatrix } = useAuthStore();
  const [editingRole, setEditingRole] = useState<Role | null>(null);

  const createDisclosure = useDisclosure();
  const editDisclosure = useDisclosure();

  const { rolesSettings } = locale.user.usersSettings;
  const empty = rolesSettings.empty;
  const createRoleLabel = rolesSettings.createRole;

  const { canWriteRoles, canReadRoles } = useMemo(
    () => ({
      canWriteRoles: isAuthorized({
        permissions: ["identity.role.write_role"],
        permissionsMatrix,
      }),
      canReadRoles: isAuthorized({
        permissions: ["identity.role.read_role", "identity.role.write_role"],
        permissionsMatrix,
        operation: "or",
      }),
    }),
    [permissionsMatrix],
  );

  const handleEdit = (role: Role) => {
    setEditingRole(role);
    editDisclosure.onOpen();
  };

  const handleCloseEdit = () => {
    setEditingRole(null);
    editDisclosure.onClose();
  };

  return (
    <div className="flex flex-col gap-4 relative">
      {canWriteRoles && (
        <div className="flex justify-end">
          <Button color="primary" size="sm" onPress={createDisclosure.onOpen}>
            {createRoleLabel}
          </Button>
        </div>
      )}

      {!canReadRoles && <UnauthorizedAlert />}

      {canReadRoles && (
        <menu className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {(isPending || isRefetching) && (
            <>
              {Array.from({ length: 6 }).map((_, index) => (
                <Skeleton key={index} className="min-h-32 rounded-lg" />
              ))}
            </>
          )}

          {!isPending &&
            !isRefetching &&
            roles?.data?.results?.length === 0 && (
              <p className="col-span-full mx-auto my-10">{empty}</p>
            )}

          {!isPending &&
            !isRefetching &&
            roles?.data?.results?.map((role) => (
              <RoleCard
                key={role?.id ?? role.name}
                role={role}
                onEdit={handleEdit}
              />
            ))}
        </menu>
      )}

      <RoleFormModal
        isOpen={createDisclosure.isOpen}
        onOpenChange={createDisclosure.onOpenChange}
        action="create"
      />

      <RoleFormModal
        isOpen={editDisclosure.isOpen}
        onOpenChange={(open: boolean) => !open && handleCloseEdit()}
        role={editingRole ?? undefined}
        action="update"
      />
    </div>
  );
}
