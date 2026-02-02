"use client";

import { RoleCard, RoleFormModal, UsersTabsNavigator } from "@/components";
import { useGetRoles } from "@/hooks";
import { Button, Divider } from "@heroui/react";
import { Skeleton } from "@heroui/react";
import { useDisclosure } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Role } from "@workspace/types";
import { BreadcrumbsComponent } from "@workspace/ui";
import React, { useState } from "react";

export function RolesListings() {
  const { locale } = useI18n();
  const { data: roles, isPending, isRefetching } = useGetRoles();
  const [editingRole, setEditingRole] = useState<Role | null>(null);

  const createDisclosure = useDisclosure();
  const editDisclosure = useDisclosure();

  const { rolesSettings } = locale.user.usersSettings;
  const { home } = locale.common.global.breadcrumbs;
  const { filters } = locale.user.usersSettings;
  const empty = rolesSettings.empty;
  const createRoleLabel = rolesSettings.createRole;

  const crumbs = [
    { route: UserRoutes.HOME_PAGE, title: home },
    {
      route: UserRoutes.ROLES_SETTINGS_PAGE,
      title: filters?.roles,
    },
  ];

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
      <BreadcrumbsComponent crumbs={crumbs} />
      <Divider />
      <UsersTabsNavigator />

      <div className="flex justify-end">
        <Button color="primary" size="sm" onPress={createDisclosure.onOpen}>
          {createRoleLabel}
        </Button>
      </div>

      <menu className="flex flex-col gap-3">
        {(isPending || isRefetching) && (
          <>
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="min-h-32 rounded-lg" />
            ))}
          </>
        )}

        {!isPending && !isRefetching && roles?.data?.results?.length === 0 && (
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
