"use client";

import { useSubmitToWorkflow } from "@/hooks";
import { useTrendingKPIsStore } from "@/stores";
import { Button, Tooltip, addToast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { TrendingKpi } from "@workspace/types";
import { Edit2, Send, Trash2 } from "lucide-react";
import React from "react";

export function TrendingKpiCardFooter({ kpi }: { kpi: TrendingKpi }) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();

  const { setSelectedTrendingKpi, setIsUpdateModalOpen, setIsDeleteModalOpen } =
    useTrendingKPIsStore();

  const { mutateAsync: submitToWorkflow, isPending: isSubmitting } =
    useSubmitToWorkflow();

  const { buttons } = locale.common.global;

  const handleSubmit = async () => {
    const response = await submitToWorkflow({
      resourceType: "trendingKpi",
      resourceId: kpi?.id || "",
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: ["GetTrendingKPIs"],
        });
      }, 500);
    }
  };

  return (
    <div className="flex items-center justify-end gap-2">
      {kpi?.status && kpi?.status === "draft" && (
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
                setSelectedTrendingKpi(kpi);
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
                setSelectedTrendingKpi(kpi);
                setIsDeleteModalOpen(true);
              }}
            />
          </Tooltip>
        </>
      )}
    </div>
  );
}
