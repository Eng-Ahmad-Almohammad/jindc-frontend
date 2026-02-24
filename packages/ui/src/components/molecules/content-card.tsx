"use client";

import { Card, CardBody, CardFooter, CardHeader } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import {
  ContentCardProps,
  ContentNodeChip,
  WorkflowStatusChip,
  cn,
} from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import React, { useMemo } from "react";

export function ContentCard({
  actions,
  className,
  resource,
  resourceType,
  ...props
}: ContentCardProps) {
  const { lang } = useI18n();

  const { title, name, description } = useMemo(() => {
    return {
      title: localize({ key: "title", lang, object: resource }) || "",
      name: localize({ key: "name", lang, object: resource }) || "",
      description:
        localize({ key: "description", lang, object: resource }) || "",
    };
  }, [resource, lang]);

  const LucideIcon =
    getLucideIconComponent(resource?.topic_metadata?.icon || "") || null;

  return (
    <Card
      as="div"
      shadow="none"
      className={cn("min-h-32", className)}
      {...props}
    >
      <CardHeader className="w-full grid grid-cols-[24px_auto] gap-2">
        {LucideIcon && <LucideIcon className="size-5 m-auto" />}

        <h3
          className={cn(
            "text-start text-lg font-semibold line-clamp-1",
            !LucideIcon && "col-span-2",
          )}
        >
          {title || name}
        </h3>

        <ContentNodeChip type={resourceType} className="col-span-2" />
        <WorkflowStatusChip status={resource?.status} className="col-span-2" />
      </CardHeader>

      <CardBody>
        <p className="text-start text-sm line-clamp-3">{description}</p>
      </CardBody>

      <CardFooter className="flex items-center justify-end gap-2">
        {actions}
      </CardFooter>
    </Card>
  );
}
