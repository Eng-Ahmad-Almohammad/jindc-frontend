"use client";

import { BASE_BACKEND_API } from "@/constants";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardProps,
  Chip,
  Tooltip,
  addToast,
} from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useRefreshKPIValue } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { KPI } from "@workspace/types";
import { cn } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { RefreshCcw, TrendingDown, TrendingUp } from "lucide-react";
import React, { useMemo } from "react";

export function KPICard({
  kpi,
  className,
  ...props
}: {
  className?: string;
  kpi: KPI;
} & CardProps) {
  const { lang, locale } = useI18n();
  const queryClient = useQueryClient();
  const { mutateAsync: refreshKPIValue, isPending: isRefreshing } =
    useRefreshKPIValue();

  const { buttons } = locale.common.global;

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

  const { valueDiff, valueDiffPercentage, valueDiffColor } = useMemo(() => {
    const valueDiff =
      Number(kpi?.current_value || 0) - Number(kpi?.previous_value || 0) + 10;

    const previousValue = Number(kpi?.previous_value || 0);
    const calculatedPercentage =
      previousValue === 0 ? 0 : (valueDiff / previousValue) * 100;
    const valueDiffPercentage = !isFinite(calculatedPercentage)
      ? 0
      : calculatedPercentage;

    const valueDiffColor =
      (valueDiff > 0
        ? kpi?.positive_change_color
        : kpi?.negative_change_color) || "gray";

    return {
      valueDiff,
      valueDiffPercentage,
      valueDiffColor,
    };
  }, [kpi]);

  const LucideIcon = getLucideIconComponent(kpi?.icon || "") || null;

  const handleRefreshKPIValue = async () => {
    const response = await refreshKPIValue({
      kpiId: kpi?.id || "",
      BASE_BACKEND_API: BASE_BACKEND_API,
    });

    if (response?.success) {
      addToast({
        title: response?.message,
        color: "success",
      });

      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: ["GetKPIs"],
        });
      }, 300);
    } else {
      addToast({
        title: response?.message,
        color: "danger",
      });
    }
  };

  return (
    <Card shadow="sm" className={cn("", className)} {...props}>
      <CardHeader className="w-full flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-2 min-w-0">
          {LucideIcon && <LucideIcon className="size-5 m-auto shrink-0" />}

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

          <Chip
            size="sm"
            variant="bordered"
            className="flex items-center gap-1"
            style={{
              color: valueDiffColor,
              backgroundColor: valueDiffColor + "30",
              border: `1px solid ${valueDiffColor}`,
            }}
            endContent={
              valueDiff > 0 ? (
                <TrendingUp className="size-3" />
              ) : (
                <TrendingDown className="size-3" />
              )
            }
          >
            <span>{valueDiffPercentage.toFixed(2)?.toLocaleString()}</span>
            <span>{"%"}</span>
          </Chip>
        </div>

        {description && (
          <p className="text-start text-sm text-gray-500">{description}</p>
        )}
      </CardHeader>

      <CardBody className="flex flex-col gap-3">
        <p className="text-start">
          <span className="text-4xl font-bold me-2">
            {Number(kpi?.current_value)?.toFixed(2)?.toLocaleString()}
          </span>
          <span className="text-sm text-gray-500">{unit}</span>
        </p>

        <menu className="w-full max-w-full flex items-center justify-start gap-2 overflow-hidden">
          {kpi?.placements?.map((placement) => {
            const placementName = localize({
              object: placement?.entity_info,
              lang: lang,
              key: "name",
            });

            if (!placementName) return null;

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
      </CardBody>

      <CardFooter className="flex items-center justify-end gap-2">
        <Tooltip content={buttons?.refresh}>
          <Button
            isIconOnly
            size="sm"
            variant="flat"
            color="warning"
            startContent={!isRefreshing && <RefreshCcw className="size-4" />}
            onPress={handleRefreshKPIValue}
            isLoading={isRefreshing}
          />
        </Tooltip>
      </CardFooter>
    </Card>
  );
}
