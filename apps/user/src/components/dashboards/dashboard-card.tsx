"use client";

import { useDeleteDashboard, useSubmitToWorkflow } from "@/hooks";
import { useDashboardStore } from "@/stores";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardProps,
  Chip,
  Divider,
  Tooltip,
  addToast,
  useDisclosure,
} from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { localize, useI18n } from "@workspace/i18n";
import { Dashboard } from "@workspace/types";
import { ConfirmationModal, WorkflowStatusChip, cn } from "@workspace/ui";
import { Edit2, Send, Trash2 } from "lucide-react";
import React, { useMemo } from "react";

export function DashboardCard({
  dashboard,
  className,
  ...props
}: {
  className?: string;
  dashboard: Dashboard;
} & CardProps) {
  const { lang, locale } = useI18n();
  const { onOpen, onOpenChange, isOpen, onClose } = useDisclosure();
  const { setSelectedDashboard, setIsEditModalOpen } = useDashboardStore();
  const queryClient = useQueryClient();

  const { mutateAsync: deleteDashboardAction, isPending: isDeleting } =
    useDeleteDashboard();

  const { mutateAsync: submitToWorkflow, isPending: isSubmittingToWorkflow } =
    useSubmitToWorkflow();

  const { deleteDashboard } = locale.user.dashboards;
  const { buttons } = locale.common.global;

  const { name, description, entity } = useMemo(() => {
    return {
      name: localize({
        object: dashboard,
        lang,
        key: "name",
      }),
      description: localize({
        object: dashboard,
        lang,
        key: "description",
      }),
      entity: localize({
        object: dashboard?.entity_info,
        lang,
        key: "name",
      }),
    };
  }, [dashboard, lang]);

  const handleSubmit = async () => {
    const response = await submitToWorkflow({
      resourceType: "dashboard",
      resourceId: dashboard?.id || "",
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: ["GetDashboards"],
        });
      }, 500);
    }
  };

  const handleEdit = () => {
    setSelectedDashboard(dashboard);
    setIsEditModalOpen(true);
  };

  const handleDelete = async () => {
    const response = await deleteDashboardAction({
      dashboardId: dashboard?.id || "",
    });

    if (response?.success) {
      addToast({
        title: response?.message,
        color: "success",
      });

      onClose();

      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: ["GetDashboards"],
        });
      }, 500);
    } else {
      addToast({
        title: response?.message,
        color: "danger",
      });
    }
  };

  return (
    <Card shadow="none" className={cn("min-h-32 px-2", className)} {...props}>
      <CardHeader className="flex flex-col gap-2 w-full justify-start items-start">
        <h3 className="text-start text-xl font-semibold">{name}</h3>
        <p className="text-sm text-gray-400">{description}</p>
      </CardHeader>

      {entity && (
        <CardBody className="flex gap-2">
          <Chip color="primary" size="sm" variant="flat">
            {entity}
          </Chip>

          <WorkflowStatusChip status={dashboard?.status} />
        </CardBody>
      )}

      <Divider />

      <CardFooter className="flex items-center justify-end gap-2">
        {dashboard?.status && dashboard?.status === "draft" && (
          <Tooltip content={buttons?.submit}>
            <Button
              isIconOnly
              size="sm"
              variant="flat"
              color="primary"
              startContent={
                !isSubmittingToWorkflow && <Send className="size-4" />
              }
              onClick={(e) => e.stopPropagation()}
              onPress={handleSubmit}
              isDisabled={isSubmittingToWorkflow}
              isLoading={isSubmittingToWorkflow}
            />
          </Tooltip>
        )}

        <Tooltip content={buttons?.edit}>
          <Button
            isIconOnly
            size="sm"
            variant="flat"
            color="warning"
            startContent={<Edit2 className="size-4" />}
            onPress={handleEdit}
          />
        </Tooltip>

        <Tooltip content={buttons?.delete}>
          <Button
            isIconOnly
            size="sm"
            variant="flat"
            color="danger"
            startContent={<Trash2 className="size-4" />}
            onPress={onOpen}
          />
        </Tooltip>

        <ConfirmationModal
          title={deleteDashboard.title}
          content={deleteDashboard.content}
          isOpen={isOpen}
          onOpenChange={onOpenChange}
          confirmBtn={{
            isLoading: isDeleting,
            onPress: handleDelete,
          }}
          declineBtn={{
            isDisabled: isDeleting,
            disabled: isDeleting,
            onPress: onClose,
          }}
        />
      </CardFooter>
    </Card>
  );
}
