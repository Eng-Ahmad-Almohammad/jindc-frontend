"use client";

import { useDeleteDashboard, useUpdateDashboard } from "@/hooks";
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
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Dashboard } from "@workspace/types";
import { ConfirmationModal, cn } from "@workspace/ui";
import { Ban, Edit2, Send, Trash2 } from "lucide-react";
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
  const { clearDashboardDraft, setDashboardDraft } = useDashboardStore();
  const { push } = useCustomRouter();
  const { mutateAsync: deleteDashboardAction, isPending: isDeleting } =
    useDeleteDashboard();
  const queryClient = useQueryClient();
  const { mutateAsync: updateDashboard, isPending: isUpdating } =
    useUpdateDashboard();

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

  const handleTogglePublish = async () => {
    const response = await updateDashboard({
      dashboardId: dashboard?.id || "",
      data: {
        is_published: !dashboard?.is_published,
      },
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    // push({
    //   href: dashboard?.is_published
    //     ? UserRoutes.DASHBOARDS_UNPUBLISHED_PAGE
    //     : UserRoutes.DASHBOARDS_PUBLISHED_PAGE,
    // });
  };

  const handleEdit = () => {
    clearDashboardDraft();
    setDashboardDraft({
      ...dashboard,
    });

    setTimeout(() => {
      push({ href: UserRoutes.DASHBOARDS_CREATE_PAGE_STEP_1 });
    }, 300);

    setTimeout(async () => {
      await queryClient.invalidateQueries({
        queryKey: ["GetDashboards"],
      });
    }, 600);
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
        <CardBody>
          <Chip color="primary" variant="bordered">
            {entity}
          </Chip>
        </CardBody>
      )}

      <Divider />

      <CardFooter className="flex items-center justify-end gap-2">
        <Tooltip
          content={
            dashboard?.is_published ? buttons?.unpublish : buttons?.publish
          }
        >
          <Button
            isIconOnly
            size="sm"
            variant={dashboard?.is_published ? "flat" : "solid"}
            color={dashboard?.is_published ? "danger" : "primary"}
            startContent={
              !isUpdating &&
              (dashboard?.is_published ? (
                <Ban className="size-4" />
              ) : (
                <Send className="size-4 " />
              ))
            }
            onPress={handleTogglePublish}
            isLoading={isUpdating}
          />
        </Tooltip>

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
