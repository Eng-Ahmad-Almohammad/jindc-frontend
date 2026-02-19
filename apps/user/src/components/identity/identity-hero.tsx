"use client";

import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import { useParams, usePathname } from "next/navigation";
import React from "react";

export function IdentityHero() {
  const { locale } = useI18n();
  const { roleId, userId } = useParams();
  const pathname = usePathname();

  const { filters, roleDetails } = locale.user.usersSettings;
  const { home, userDetails } = locale.common.global.breadcrumbs;

  const userCrumbs = [
    { route: UserRoutes.HOME_PAGE, title: home },
    { route: UserRoutes.USERS_SETTINGS_PAGE, title: filters?.users },
    ...(userId
      ? [
          {
            route: UserRoutes.USER_DETAILS_PAGE.replace(
              "USER_ID",
              userId as string,
            ),
            title: userDetails,
          },
        ]
      : []),
  ];

  const roleCrumbs = [
    { route: UserRoutes.HOME_PAGE, title: home },
    { route: UserRoutes.ROLES_SETTINGS_PAGE, title: filters?.roles },
    ...(roleId
      ? [
          {
            route: UserRoutes.ROLE_DETAILS_PAGE.replace(
              "ROLE_ID",
              roleId as string,
            ),
            title: roleDetails?.title,
          },
        ]
      : []),
  ];

  return (
    <BreadcrumbsComponent
      crumbs={
        pathname.includes(UserRoutes.USERS_SETTINGS_PAGE)
          ? userCrumbs
          : roleCrumbs
      }
    />
  );
}
