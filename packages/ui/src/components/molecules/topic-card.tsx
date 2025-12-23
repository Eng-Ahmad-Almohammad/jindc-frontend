"use client";

import { Card, CardBody, CardFooter, CardHeader } from "@heroui/react";
import { TopicCardProps, cn } from "@workspace/ui";
import React from "react";

export function TopicCard({
  title,
  description,
  actions,
  className,
  ...props
}: TopicCardProps) {
  return (
    <Card shadow="none" className={cn("min-h-32", className)} {...props}>
      <CardHeader>
        <h3 className="text-start text-lg font-semibold">{title}</h3>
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
