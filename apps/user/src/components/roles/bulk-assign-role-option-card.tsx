"use client";

import { Card, CardBody, CardHeader } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { Role } from "@workspace/types";
import { cn } from "@workspace/ui";
import React from "react";

export function BulkAssignRoleOptionCard({
  role,
  isSelected,
  onSelect,
}: {
  role: Role;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const { lang } = useI18n();

  return (
    <Card
      isPressable
      className={cn(
        "transition-all duration-200",
        isSelected &&
          "ring-2 ring-primary bg-primary-50 dark:bg-primary-900/20",
      )}
      onPress={onSelect}
    >
      <CardHeader className="pb-0">
        <h3 className="text-base font-semibold">
          {localize({ key: "name", lang, object: role })}
        </h3>
      </CardHeader>
      <CardBody className="pt-2">
        <p className="text-sm text-default-500 line-clamp-2">
          {role.description ?? "—"}
        </p>
      </CardBody>
    </Card>
  );
}
