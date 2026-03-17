"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { CitizenApplication } from "@workspace/types";
import { ApplicationStatusChip } from "@workspace/ui";
import { format } from "date-fns";
import React from "react";

export function ApplicationsTable({
  applications,
}: {
  applications: CitizenApplication[];
}) {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { table } = locale.web.applications.myApplications;
  const { breadcrumbs } = locale.web.applications;
  const serviceLabels: Record<string, string> = {
    request_data: breadcrumbs.statisticalDataRequest,
    researcher: breadcrumbs.transferToResearcher,
  };

  const handleRowPress = (id: string) => {
    push({
      href: WebRoutes.PROFILE_APPLICATION_DETAILS_PAGE.replace("APPLICATION_ID", id),
    });
  };

  return (
    <Table
      aria-label={locale.web.applications.myApplications.title}
      classNames={{ wrapper: "shadow-none" }}
    >
      <TableHeader>
        <TableColumn>{table?.id}</TableColumn>
        <TableColumn>{table?.service ?? "Service"}</TableColumn>
        <TableColumn>{table?.status}</TableColumn>
        <TableColumn>{table?.createdAt}</TableColumn>
      </TableHeader>

      <TableBody>
        {applications?.map((app) => (
          <TableRow
            key={app.id}
            className="cursor-pointer hover:bg-default-100 transition-colors"
            onClick={() => handleRowPress(app.id)}
          >
            <TableCell>{app?.application_number || "-"}</TableCell>

            <TableCell>
              {app?.application_type && serviceLabels[app.application_type]
                ? serviceLabels[app.application_type]
                : "-"}
            </TableCell>

            <TableCell>
              {app?.status ? (
                <ApplicationStatusChip status={app.status} />
              ) : (
                "-"
              )}
            </TableCell>
            <TableCell>
              {app?.created_at
                ? format(new Date(app.created_at), "yyyy-MM-dd")
                : "-"}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
