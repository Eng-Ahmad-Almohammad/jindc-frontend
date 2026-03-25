"use client";

import { Card, CardBody, CardHeader, Chip } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Workflow } from "@workspace/types";
import React from "react";

export function WorkflowCard({ workflow }: { workflow: Workflow }) {
  const { locale, lang } = useI18n();
  const { push } = useCustomRouter();
  const { workflowCard } = locale.user.servicesSettings;

  const handlePress = () => {
    push({
      href: UserRoutes.WORKFLOW_DETAILS_PAGE.replace(
        "WORKFLOW_ID",
        workflow.id ?? "",
      ),
    });
  };

  return (
    <Card
      isPressable
      className="transition-all hover:scale-[1.02] hover:shadow-md"
      onPress={handlePress}
    >
      <CardHeader className="flex flex-col items-start gap-2">
        <h3 className="text-lg font-semibold">
          {localize({ key: "name", lang, object: workflow })}
        </h3>

        <div className="flex gap-2 flex-wrap">
          <Chip size="sm" variant="flat" color="primary">
            {workflowCard.version}: {workflow.version}
          </Chip>

          <Chip
            size="sm"
            variant="flat"
            color={workflow.active ? "success" : "default"}
          >
            {workflow.active ? workflowCard.active : workflowCard.inactive}
          </Chip>
        </div>
      </CardHeader>

      <CardBody className="pt-0">
        <p className="text-sm text-default-500">
          {new Date(workflow.updated_at).toLocaleDateString()}
        </p>
      </CardBody>
    </Card>
  );
}
