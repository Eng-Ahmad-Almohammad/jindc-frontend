"use client";

import { isAuthorized } from "@/auth";
import { TrendingKpiCardFooter } from "@/components";
import { useAuthStore } from "@/stores";
import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardProps,
  Chip,
  Tooltip,
} from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { TrendingKpi } from "@workspace/types";
import { WorkflowStatusChip, cn } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import React, { useMemo } from "react";

export function TrendingKpiCard({
  kpi,
  className,
  ...props
}: {
  className?: string;
  kpi: TrendingKpi;
} & CardProps) {
  const { lang } = useI18n();
  const { permissionsMatrix } = useAuthStore();

  const { name, description, unit } = useMemo(() => {
    return {
      name: localize({ object: kpi, lang, key: "name" }),
      description: localize({ object: kpi, lang, key: "description" }),
      unit: localize({ object: kpi, lang, key: "unit" }),
    };
  }, [kpi, lang]);

  const LucideIcon = getLucideIconComponent(kpi?.icon || "") || null;

  const { canWriteTrendingKPI } = useMemo(
    () => ({
      canWriteTrendingKPI: isAuthorized({
        permissions: ["kpi.kpiwithtrends.write_kpiwithtrends"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  return (
    <Card shadow="sm" className={cn("", className)} {...props}>
      <CardHeader className="flex flex-col items-start gap-2">
        <div className="flex w-full items-center gap-2">
          {LucideIcon && <LucideIcon className="size-5 shrink-0" />}

          <Tooltip content={name}>
            <h3 className="text-start text-lg font-semibold truncate min-w-0">
              {name}
            </h3>
          </Tooltip>

          <WorkflowStatusChip status={kpi?.status} className="ms-auto" />
        </div>

        {description && (
          <p className="text-start text-sm text-gray-500 line-clamp-2">
            {description}
          </p>
        )}
      </CardHeader>

      <CardBody className="flex flex-col gap-3">
        <p className="text-start">
          <span className="text-4xl font-bold me-2">
            {Number(kpi?.cached_value || 0)?.toFixed(2)}
          </span>
          <span className="text-sm text-gray-500">{unit}</span>
        </p>

        <menu className="w-full max-w-full flex items-center justify-start gap-2 overflow-hidden">
          {kpi?.placements?.map((placement) => {
            const topicPlacementName = localize({
              object: placement?.topic_info,
              lang,
              key: "name",
            });

            const placePlacementName = localize({
              object: placement?.place_info,
              lang,
              key: "name",
            });

            if (!topicPlacementName && !placePlacementName) return null;

            const placementName =
              topicPlacementName && placePlacementName
                ? `${placePlacementName} - ${topicPlacementName}`
                : placePlacementName || topicPlacementName || "";

            return (
              <Tooltip key={placement?.id} content={placementName}>
                <Chip
                  size="sm"
                  variant="bordered"
                  color="primary"
                  className="max-w-[200px] min-w-0"
                  classNames={{
                    content:
                      "min-w-0 truncate overflow-hidden text-ellipsis whitespace-nowrap",
                    base: "max-w-[200px] min-w-0",
                  }}
                >
                  {placementName}
                </Chip>
              </Tooltip>
            );
          })}
        </menu>

        <WorkflowStatusChip status={kpi?.status} className="w-fit" />
      </CardBody>

      <CardFooter className="flex items-center justify-end gap-2">
        {canWriteTrendingKPI && <TrendingKpiCardFooter kpi={kpi} />}
      </CardFooter>
    </Card>
  );
}
