"use client";

import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Breadcrumb, BreadcrumbsComponent } from "@workspace/ui";
import { useParams } from "next/navigation";
import React, { useMemo } from "react";

export function OrganizationHero() {
  const { locale } = useI18n();
  const { directorateId, departmentId } = useParams();

  const { home } = locale.common.global.breadcrumbs;
  const { breadcrumbs } = locale.user.organization;

  const crumbs = useMemo((): Breadcrumb[] => {
    const items: Breadcrumb[] = [
      { route: UserRoutes.HOME_PAGE, title: home },
      { route: UserRoutes.ORGANIZATION_PAGE, title: breadcrumbs.organization },
    ];

    if (directorateId && typeof directorateId === "string") {
      items.push({
        route: UserRoutes.DIRECTORATE_DETAILS_PAGE.replace(
          "DIRECTORATE_ID",
          directorateId,
        ),
        title: breadcrumbs.directorate,
      });
    }

    if (
      departmentId &&
      typeof departmentId === "string" &&
      directorateId &&
      typeof directorateId === "string"
    ) {
      items.push({
        route: UserRoutes.DEPARTMENT_DETAILS_PAGE.replace(
          "DIRECTORATE_ID",
          directorateId,
        ).replace("DEPARTMENT_ID", departmentId),
        title: breadcrumbs.department,
      });
    }

    return items;
  }, [home, breadcrumbs, directorateId, departmentId]);

  return <BreadcrumbsComponent crumbs={crumbs} />;
}
