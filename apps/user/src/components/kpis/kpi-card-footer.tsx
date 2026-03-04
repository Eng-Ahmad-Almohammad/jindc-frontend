"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useRefreshKPIValue, useSubmitToWorkflow } from "@/hooks";
import { useKPIsStore } from "@/stores";
import { Button, Tooltip, addToast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { KPI } from "@workspace/types";
import { Edit2, RefreshCcw, Send, Trash2 } from "lucide-react";
import React from "react";

export function KpiCardFooter({
  kpi,
  isDetailsKpi,
}: {
  kpi: KPI;
  isDetailsKpi?: boolean;
}) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();

  const { setSelectedKpi, setIsUpdateModalOpen, setIsDeleteModalOpen } =
    useKPIsStore();

  const { mutateAsync: submitToWorkflow, isPending: isSubmitting } =
    useSubmitToWorkflow();

  const { mutateAsync: refreshKPIValue, isPending: isRefreshing } =
    useRefreshKPIValue();

  const { buttons } = locale.common.global;

  const handleRefresh = async () => {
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

  const handleSubmit = async () => {
    const response = await submitToWorkflow({
      resourceType: "kpi",
      resourceId: kpi?.id || "",
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: ["GetKPIs"],
        });
      }, 500);
    }
  };

  return (
    <div className="flex items-center justify-end gap-2">
      {kpi?.status && kpi?.status === "draft" && !isDetailsKpi && (
        <Tooltip content={buttons?.submit}>
          <Button
            isIconOnly
            size="sm"
            variant="flat"
            color="primary"
            startContent={!isSubmitting && <Send className="size-4" />}
            onClick={(e) => e.stopPropagation()}
            onPress={handleSubmit}
            isDisabled={isSubmitting}
            isLoading={isSubmitting}
          />
        </Tooltip>
      )}

      {!isDetailsKpi && (
        <Tooltip content={buttons?.refresh}>
          <Button
            isIconOnly
            size="sm"
            variant="flat"
            color="success"
            startContent={!isRefreshing && <RefreshCcw className="size-4" />}
            onPress={handleRefresh}
            isLoading={isRefreshing}
          />
        </Tooltip>
      )}

      {kpi?.status && ["draft", "completed"].includes(kpi?.status) && (
        <>
          <Tooltip content={buttons?.edit}>
            <Button
              isIconOnly
              size="sm"
              variant="flat"
              color="warning"
              startContent={<Edit2 className="size-4" />}
              onPress={() => {
                setSelectedKpi(kpi);
                setIsUpdateModalOpen(true);
              }}
            />
          </Tooltip>

          <Tooltip content={buttons?.delete}>
            <Button
              isIconOnly
              size="sm"
              variant="flat"
              color="danger"
              startContent={<Trash2 className="size-4" />}
              onPress={() => {
                setSelectedKpi(kpi);
                setIsDeleteModalOpen(true);
              }}
            />
          </Tooltip>
        </>
      )}
    </div>
  );
}
