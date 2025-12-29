"use client";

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
  useDisclosure,
} from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Dataset } from "@workspace/types";
import { ConfirmationModal, cn } from "@workspace/ui";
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
  const { clearDatasetDraft, setDatasetDraft } = useDatasetStore();
  const { push } = useCustomRouter();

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

  const handlePublish = async () => {};

  const handleEdit = () => {
    clearDatasetDraft();
    setDatasetDraft({
      ...dataset,
      superset_id: dataset.superset_dataset_id,
    });

    setTimeout(() => {
      push({ href: UserRoutes.DATASETS_CREATE_PAGE_STEP_1 });
    }, 300);
  };

  const handleDelete = async () => {};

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
        <Tooltip content={buttons?.publish}>
          <Button
            isIconOnly
            size="sm"
            variant="flat"
            color="primary"
            startContent={<Send className="size-4" />}
            onPress={handlePublish}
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
            onPress: handleDelete,
          }}
          declineBtn={{
            onPress: onClose,
          }}
        />
      </CardFooter>
    </Card>
  );
}
