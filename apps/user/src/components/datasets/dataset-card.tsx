"use client";

import { useDeleteDataset, useUpdateDataset } from "@/hooks";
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
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Dataset } from "@workspace/types";
import { ConfirmationModal, cn } from "@workspace/ui";
import { Ban, Edit2, Send, Trash2 } from "lucide-react";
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
  const { clearDatasetDraft, setDatasetDraft } = useDatasetStore();
  const { push } = useCustomRouter();
  const queryClient = useQueryClient();

  const { mutateAsync: deleteDatasetAction, isPending: isDeleting } =
    useDeleteDataset();

  const { mutateAsync: updateDataset, isPending: isUpdating } =
    useUpdateDataset();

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

  const handleTogglePublish = async () => {
    const response = await updateDataset({
      datasetId: dataset?.id || "",
      data: {
        is_published: !dataset?.is_published,
      },
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    // push({
    //   href: dataset?.is_published
    //     ? UserRoutes.DATASETS_UNPUBLISHED_PAGE
    //     : UserRoutes.DATASETS_PUBLISHED_PAGE,
    // });
  };

  const handleEdit = () => {
    clearDatasetDraft();
    setDatasetDraft({
      ...dataset,
      superset_dataset_id: dataset.superset_dataset_id,
    });

    setTimeout(() => {
      push({ href: UserRoutes.DATASETS_CREATE_PAGE_STEP_1 });
    }, 300);

    setTimeout(async () => {
      await queryClient.invalidateQueries({
        queryKey: ["GetDatasets"],
      });
    }, 600);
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

      <CardBody>
        <ul className="flex flex-wrap gap-2 items-center">
          {dataset.selected_columns?.map((column) => (
            <Chip key={column.name} color="primary" variant="flat" size="sm">
              {column.label}
            </Chip>
          ))}
        </ul>
      </CardBody>

      <Divider />

      <CardFooter className="flex items-center justify-end gap-2">
        <Tooltip
          content={
            dataset?.is_published ? buttons?.unpublish : buttons?.publish
          }
        >
          <Button
            isIconOnly
            size="sm"
            variant={dataset?.is_published ? "flat" : "solid"}
            color={dataset?.is_published ? "danger" : "primary"}
            startContent={
              dataset?.is_published ? (
                <Ban className="size-4" />
              ) : (
                <Send className="size-4 " />
              )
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
