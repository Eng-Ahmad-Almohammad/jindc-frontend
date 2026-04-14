"use client";

import { isAuthorized } from "@/auth";
import { KpiCardFooter } from "@/components";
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
import { KPI } from "@workspace/types";
import { WorkflowStatusChip, cn } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { ArrowUp } from "lucide-react";
import React, { useMemo } from "react";

export function KPICard({
  kpi,
  className,
  isDetailsKpi,
  ...props
}: {
  className?: string;
  kpi: KPI;
  isDetailsKpi?: boolean;
} & CardProps) {
  const { lang, locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();

  const { name, description, unit } = useMemo(() => {
    const name = localize({
      object: kpi,
      lang: lang,
      key: "name",
    });

    const description = localize({
      object: kpi,
      lang: lang,
      key: "description",
    });

    const unit = localize({
      object: kpi,
      lang: lang,
      key: "unit",
    });

    return {
      name,
      description,
      unit,
    };
  }, [kpi, lang]);

  const { change, changeColor, hasChangeValue, isPositive } = useMemo(() => {
    const currentValue = kpi?.current_value ? parseFloat(kpi.current_value) : 0;
    const previousValue = kpi?.previous_value
      ? parseFloat(kpi.previous_value)
      : null;

    let change: number | null = null;
    if (previousValue !== null) {
      change = currentValue - previousValue;
    }

    const hasChangeValue = change !== null;
    const isPositive = change !== null && change >= 0;

    const changeColor = hasChangeValue
      ? isPositive
        ? kpi?.positive_change_color || "#16a34a"
        : kpi?.negative_change_color || "#dc2626"
      : "#6b7280";

    return { change, changeColor, hasChangeValue, isPositive };
  }, [kpi]);

  const LucideIcon = getLucideIconComponent(kpi?.icon || "") || null;

  const { canWriteKPI } = useMemo(
    () => ({
      canWriteKPI: isAuthorized({
        permissions: ["kpi.kpi.write_kpi"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  return (
    <Card shadow="sm" className={cn("", className)} {...props}>
      <CardHeader className="w-full flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-2 min-w-0">
          {LucideIcon && (
            <LucideIcon
              className="size-5 m-auto shrink-0"
              style={{
                color: kpi?.icon_color,
              }}
            />
          )}

          <Tooltip content={name}>
            <h3
              className={cn(
                "text-start text-lg font-semibold truncate min-w-0 max-w-full whitespace-nowrap overflow-hidden",
                !LucideIcon && "col-span-2",
              )}
            >
              {name}
            </h3>
          </Tooltip>

          {!isDetailsKpi && (
            <Chip
              size="sm"
              variant="bordered"
              className="flex items-center gap-1"
              style={{
                color: changeColor,
                backgroundColor: `${changeColor}20`,
                border: `1px solid ${changeColor}`,
              }}
              endContent={
                <ArrowUp
                  className={cn(
                    "size-3",
                    hasChangeValue && !isPositive && "rotate-180",
                  )}
                />
              }
            >
              <span>
                {hasChangeValue && isPositive ? "+" : ""}
                {hasChangeValue ? change?.toLocaleString() : "-"}
              </span>
            </Chip>
          )}
        </div>

        {description && (
          <p className="text-start text-sm text-gray-500">{description}</p>
        )}
      </CardHeader>

      <CardBody className="flex flex-col gap-3">
        <p className="text-start">
          <span className="text-4xl font-bold me-2">
            {Number(isDetailsKpi ? kpi?.cached_value : kpi?.current_value)
              ?.toFixed(2)
              ?.toLocaleString()}
          </span>
          <span className="text-sm text-gray-500">{unit}</span>
        </p>

        <menu className="w-full max-w-full flex items-center justify-start gap-2 overflow-hidden">
          {kpi?.placements?.map(({ id, entity_info }) => {
            let placementName: string | null = null;

            if (entity_info?.type === "mainpage") {
              placementName = locale.user.kpis.addNewKPI.kingdomPage;
            } else
              placementName =
                localize({
                  object: entity_info,
                  lang: lang,
                  key: "name",
                }) || null;

            if (!placementName) return null;

            return (
              <Tooltip key={id} content={placementName}>
                <Chip
                  size="sm"
                  variant="flat"
                  color="success"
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

        {!isDetailsKpi && (
          <WorkflowStatusChip status={kpi?.status} className="w-fit" />
        )}
      </CardBody>

      <CardFooter className="flex items-center justify-end gap-2">
        {canWriteKPI && <KpiCardFooter kpi={kpi} isDetailsKpi={isDetailsKpi} />}
      </CardFooter>
    </Card>
  );
}
