"use client";

import { isAuthorized } from "@/auth";
import { useAuthStore } from "@/stores";
import { Tab, Tabs } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { usePathname } from "next/navigation";
import React, { useMemo } from "react";

export function UsersTabsNavigator() {
  const { locale } = useI18n();
  const { filters } = locale.user.usersSettings;
  const { push } = useCustomRouter();
  const pathname = usePathname();
  const { permissionsMatrix } = useAuthStore();

  const tabs = useMemo(() => {
    const result: { key: string; title: string }[] = [];

    if (
      isAuthorized({
        permissions: ["identity.user.read_user"],
        permissionsMatrix,
        operation: "or",
      })
    ) {
      result.push({
        key: UserRoutes.USERS_SETTINGS_PAGE,
        title: filters?.users,
      });
    }

    if (
      isAuthorized({
        permissions: ["identity.role.read_role"],
        permissionsMatrix,
        operation: "or",
      })
    ) {
      result.push({
        key: UserRoutes.ROLES_SETTINGS_PAGE,
        title: filters?.roles,
      });
    }

    return result;
  }, [filters, permissionsMatrix]);

  return (
    <Tabs
      color="primary"
      variant="underlined"
      className="my-3"
      selectedKey={
        pathname?.includes("roles")
          ? UserRoutes.ROLES_SETTINGS_PAGE
          : UserRoutes.USERS_SETTINGS_PAGE
      }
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
