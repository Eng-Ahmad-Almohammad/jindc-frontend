"use client";

import { isAuthorized } from "@/auth";
import { useAuthStore } from "@/stores";
import { Tab, Tabs } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { usePathname } from "next/navigation";
import React, { useMemo } from "react";

export function IdentityTabsNavigator() {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const pathname = usePathname();
  const { permissionsMatrix } = useAuthStore();

  const { filters } = locale.user.usersSettings;

  const { isUsersAuthorized, isRolesAuthorized } = useMemo(
    () => ({
      isUsersAuthorized: isAuthorized({
        permissions: ["identity.user.read_user"],
        permissionsMatrix,
        operation: "or",
      }),
      isRolesAuthorized: isAuthorized({
        permissions: ["identity.role.read_role"],
        permissionsMatrix,
        operation: "or",
      }),
    }),
    [permissionsMatrix],
  );

  const selectedKey = useMemo(() => {
    if (pathname?.includes("users") && isUsersAuthorized) {
      return UserRoutes.USERS_SETTINGS_PAGE;
    }
    if (pathname?.includes("roles") && isRolesAuthorized) {
      return UserRoutes.ROLES_SETTINGS_PAGE;
    }
    return null;
  }, [pathname, isUsersAuthorized, isRolesAuthorized]);

  const tabs = useMemo(() => {
    const result: { key: string; title: string }[] = [];

    if (isUsersAuthorized) {
      result.push({
        key: UserRoutes.USERS_SETTINGS_PAGE,
        title: filters?.users,
      });
    }

    if (isRolesAuthorized) {
      result.push({
        key: UserRoutes.ROLES_SETTINGS_PAGE,
        title: filters?.roles,
      });
    }

    return result;
  }, [filters, isUsersAuthorized, isRolesAuthorized]);

  return (
    <Tabs
      color="primary"
      variant="underlined"
      className="my-3"
      selectedKey={selectedKey}
      onSelectionChange={(key) => {
        push({
          href: key as string,
        });
      }}
    >
      {tabs?.map((item) => (
        <Tab key={item?.key} title={item?.title} className="font-bold" />
      ))}
    </Tabs>
  );
}
