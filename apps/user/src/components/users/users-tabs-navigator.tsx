"use client";

import { Tab, Tabs } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { usePathname } from "next/navigation";
import React from "react";

export function UsersTabsNavigator() {
  const { locale } = useI18n();
  const { filters } = locale.user.usersSettings;
  const { push } = useCustomRouter();
  const pathname = usePathname();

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
      {[
        {
          key: UserRoutes.USERS_SETTINGS_PAGE,
          title: filters?.users,
        },
        {
          key: UserRoutes.ROLES_SETTINGS_PAGE,
          title: filters?.roles,
        },
      ]?.map((item) => (
        <Tab key={item?.key} title={item?.title} className="font-bold" />
      ))}
    </Tabs>
  );
}
