"use client";

import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import React, { useMemo } from "react";

export function AuditLogsPageBreadcrumbs() {
  const { locale } = useI18n();
  const { home } = locale.common.global.breadcrumbs;
  const { breadcrumbs } = locale.user.auditLogs;

  const crumbs = useMemo(
    () => [
      { route: UserRoutes.HOME_PAGE, title: home },
      {
        route: UserRoutes.AUDIT_LOGS_PAGE,
        title: breadcrumbs.auditLogs,
        isDisabled: true,
      },
    ],
    [breadcrumbs.auditLogs, home],
  );

  return <BreadcrumbsComponent crumbs={crumbs} className="my-6" />;
}
