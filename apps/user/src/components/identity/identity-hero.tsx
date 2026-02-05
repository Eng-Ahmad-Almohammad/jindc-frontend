"use client";

import { UsersTabsNavigator } from "@/components";
import { Divider } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import React from "react";

export function IdentityHero() {
  const { locale } = useI18n();

  const { filters } = locale.user.usersSettings;
  const { home } = locale.common.global.breadcrumbs;

  const crumbs = [
    { route: UserRoutes.HOME_PAGE, title: home },
    { route: UserRoutes.USERS_SETTINGS_PAGE, title: filters?.users },
  ];

  return (
    <section className="flex flex-col gap-2">
      <BreadcrumbsComponent crumbs={crumbs} />
      <Divider />
      <UsersTabsNavigator />
    </section>
  );
}
