"use client";

import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import { useParams } from "next/navigation";
import React, { useMemo } from "react";

export function AuditLogDetailsBreadcrumbs() {
  const { locale } = useI18n();
  const { logId } = useParams<{ logId: string }>();
  const { home } = locale.common.global.breadcrumbs;
  const { breadcrumbs } = locale.user.auditLogs;

  const crumbs = useMemo(() => {
    const id = typeof logId === "string" ? logId : "";
    return [
      { route: UserRoutes.HOME_PAGE, title: home },
      { route: UserRoutes.AUDIT_LOGS_PAGE, title: breadcrumbs.auditLogs },
      {
        route: UserRoutes.AUDIT_LOG_DETAILS_PAGE.replace("LOG_ID", id),
        title: breadcrumbs.details,
        isDisabled: true,
      },
    ];
  }, [breadcrumbs.auditLogs, breadcrumbs.details, home, logId]);

  return <BreadcrumbsComponent crumbs={crumbs} className="my-6" />;
}
