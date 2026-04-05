"use client";

import { getLocalizedAuditLogActionChip } from "@/utils";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { SystemAuditLog } from "@workspace/types";
import { Card, CardBody, CardHeader, Chip } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import React, { useMemo } from "react";

export function AuditLogListCard({ log }: { log: SystemAuditLog }) {
  const { push } = useCustomRouter();
  const { lang, locale } = useI18n();
  const actionLabel = getLocalizedAuditLogActionChip(
    log.action,
    locale.user.auditLogs.actionChips,
  );

  const formattedTime = useMemo(() => {
    try {
      return new Date(log.timestamp).toLocaleString(
        lang === "ar" ? "ar-SA" : "en-GB",
        {
          dateStyle: "medium",
          timeStyle: "short",
        },
      );
    } catch {
      return log.timestamp;
    }
  }, [lang, log.timestamp]);

  const href = UserRoutes.AUDIT_LOG_DETAILS_PAGE.replace("LOG_ID", log.id);

  return (
    <Card
      isPressable
      shadow="sm"
      className="transition-all hover:scale-[1.01] hover:shadow-md"
      onPress={() => {
        push({ href });
      }}
    >
      <CardHeader className="flex flex-col items-start gap-2 pb-0">
        <p className="text-lg font-semibold text-foreground">
          {log.module_display}
        </p>
        <Chip size="sm" variant="flat" color="primary">
          {actionLabel}
        </Chip>
      </CardHeader>
      <CardBody className="pt-2">
        <p className="text-sm text-default-500">{formattedTime}</p>
      </CardBody>
    </Card>
  );
}
