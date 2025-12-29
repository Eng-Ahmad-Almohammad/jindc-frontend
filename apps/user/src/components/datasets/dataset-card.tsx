"use client";

import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardProps,
} from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { Dataset } from "@workspace/types";
import { cn } from "@workspace/ui";
import React, { useMemo } from "react";

export function DatasetCard({
  dataset,
  className,
  ...props
}: {
  className?: string;
  dataset: Dataset;
} & CardProps) {
  const { lang } = useI18n();

  const [name] = useMemo(() => {
    return [
      localize({
        object: dataset,
        lang,
        key: "name",
      }),
    ];
  }, [dataset, lang]);

  return (
    <Card shadow="none" className={cn("min-h-32", className)} {...props}>
      <CardHeader>
        <h3 className="text-start text-lg font-semibold">{name}</h3>
      </CardHeader>

      <CardBody>
        <p className="text-start text-sm line-clamp-3"></p>
      </CardBody>

      <CardFooter className="flex items-center justify-end gap-2"></CardFooter>
    </Card>
  );
}
