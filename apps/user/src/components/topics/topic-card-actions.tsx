"use client";

import { TopicModal } from "@/components";
import { useTopicProcess } from "@/hooks";
import { Button, useDisclosure } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { SectionFolder, Topic, TopicSection } from "@workspace/types";
import { ConfirmationModal } from "@workspace/ui";
import { Edit2, Trash2 } from "lucide-react";
import React from "react";

export function TopicCardActions({
  resource,
  resourceType,
}: {
  resource: Topic | TopicSection | SectionFolder;
  resourceType: "topic" | "section" | "folder";
}) {
  const { locale } = useI18n();
  const deleteDisclosure = useDisclosure();
  const editDisclosure = useDisclosure();
  const { mutateAsync, isPending } = useTopicProcess();
  const queryClient = useQueryClient();

  const { deleteTopic, deleteSection, deleteFolder } = locale.user.topics;

  const deleteMapping = {
    topic: deleteTopic,
    section: deleteSection,
    folder: deleteFolder,
  };

  const handleDelete = async () => {
    const response = await mutateAsync({
      data: {},
      resourceId: resource?.id || "",
      resourceType,
      processType: "delete",
    });

    if (response?.success) {
      deleteDisclosure.onClose();

      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: [
            `Get${resourceType.charAt(0).toUpperCase() + resourceType.slice(1)}s`,
          ],
        });
      }, 500);
    }
  };

  return (
    <>
      <Button
        isIconOnly
        size="sm"
        variant="flat"
        color="warning"
        startContent={<Edit2 className="size-4" />}
        onClick={(e) => {
          e.stopPropagation();
        }}
        onPress={editDisclosure?.onOpen}
      />

      <Button
        isIconOnly
        size="sm"
        variant="flat"
        color="danger"
        startContent={<Trash2 className="size-4" />}
        onClick={(e) => {
          e.stopPropagation();
        }}
        onPress={deleteDisclosure?.onOpen}
      />

      <TopicModal
        resource={resource}
        resourceType={resourceType}
        isOpen={editDisclosure?.isOpen}
        onOpenChange={editDisclosure?.onOpenChange}
        onClose={editDisclosure?.onClose}
      />

      <ConfirmationModal
        title={deleteMapping[resourceType]?.title}
        content={deleteMapping[resourceType]?.description}
        isOpen={deleteDisclosure?.isOpen}
        onOpenChange={deleteDisclosure?.onOpenChange}
        confirmBtn={{
          onPress: handleDelete,
          isLoading: isPending,
        }}
        declineBtn={{
          onPress: deleteDisclosure?.onClose,
          isDisabled: isPending,
          disabled: isPending,
        }}
      />
    </>
  );
}
