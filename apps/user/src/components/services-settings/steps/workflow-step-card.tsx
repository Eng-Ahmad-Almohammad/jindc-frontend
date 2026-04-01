"use client";

import { isAuthorized } from "@/auth";
import { useAuthStore } from "@/stores";
import { Card, CardFooter, CardHeader } from "@heroui/react";
import { Button, Chip } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { WorkflowStep } from "@workspace/types";
import { Pencil } from "lucide-react";
import React, { useMemo } from "react";

export function WorkflowStepCard({
  step,
  onEdit,
}: {
  step: WorkflowStep;
  onEdit: () => void;
}) {
  const { locale, lang } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const { buttons } = locale.common.global;
  const { initial } = locale.user.servicesSettings.workflowStep;

  const canEditDeadlineConfig = useMemo(
    () =>
      isAuthorized({
        permissions: [
          "workflow.workflowstepdeadlineconfig.write_workflowstepdeadlineconfig",
        ],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  return (
    <Card className="transition-all hover:shadow-md">
      <CardHeader className="flex flex-col items-start gap-1">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="text-base font-semibold">
            {localize({ key: "name", lang, object: step })}
          </h3>

          {step.is_initial && (
            <Chip size="sm" variant="flat" color={"primary"}>
              {initial}
            </Chip>
          )}
        </div>

        <p className="text-sm text-default-500"></p>
      </CardHeader>

      {canEditDeadlineConfig && (
        <CardFooter className="pt-0">
          <Button
            size="sm"
            variant="ghost"
            color="primary"
            className="w-fit ms-auto"
            startContent={<Pencil className="size-4" />}
            onPress={onEdit}
          >
            {buttons?.edit}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
