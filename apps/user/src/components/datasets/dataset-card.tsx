"use client";

import { useDeleteDataset, useSubmitToWorkflow } from "@/hooks";
import { useDatasetStore } from "@/stores";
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
import { Dataset } from "@workspace/types";
import { ConfirmationModal, WorkflowStatusChip, cn } from "@workspace/ui";
import { Edit2, Send, Trash2 } from "lucide-react";
import React, { useMemo } from "react";

export function DatasetCard({
  dataset,
  className,
  ...props
}: {
  className?: string;
  dataset: Dataset;
} & CardProps) {
  const { lang, locale } = useI18n();
  const { onOpen, onOpenChange, isOpen, onClose } = useDisclosure();
  const { setSelectedDataset, setIsEditModalOpen } = useDatasetStore();
  const queryClient = useQueryClient();

  const { mutateAsync: deleteDatasetAction, isPending: isDeleting } =
    useDeleteDataset();

  const { mutateAsync: submitToWorkflow, isPending: isSubmittingToWorkflow } =
    useSubmitToWorkflow();

  const { deleteDataset } = locale.user.datasets;
  const { buttons } = locale.common.global;

  const [name] = useMemo(() => {
    return [
      localize({
        object: dataset,
        lang,
        key: "name",
      }),
    ];
  }, [dataset, lang]);

  const handleSubmit = async () => {
    const response = await submitToWorkflow({
      resourceType: "dataset",
      resourceId: dataset?.id || "",
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: ["GetDatasets"],
        });
      }, 500);
    }
  };

  const handleEdit = () => {
    setSelectedDataset(dataset);
    setIsEditModalOpen(true);
  };

  const handleDelete = async () => {
    const response = await deleteDatasetAction({
      datasetId: dataset?.id || "",
    });

    if (response?.success) {
      addToast({
        title: response?.message,
        color: "success",
      });

      onClose();

      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: ["GetDatasets"],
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

        <p className="text-sm text-gray-400">
          <span>
            {localize({
              lang,
              key: "title",
              object: dataset?.node_hierarchy,
            })}
          </span>

          <span className="mx-1">{"/"}</span>

          <span>
            {localize({
              lang,
              key: "title",
              object: dataset?.node_hierarchy?.parent,
            })}
          </span>
        </p>
      </CardHeader>

      <CardBody className="flex gap-2">
        <ul className="flex flex-wrap gap-2 items-center">
          {dataset.selected_columns?.map((column) => (
            <Chip key={column.name} color="primary" variant="flat" size="sm">
              {column.label}
            </Chip>
          ))}
        </ul>

        <WorkflowStatusChip status={dataset?.status} />
      </CardBody>

      <Divider />

      <CardFooter className="flex items-center justify-end gap-2">
        {dataset?.status && dataset?.status === "draft" && (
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
          title={deleteDataset.title}
          content={deleteDataset.content}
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
