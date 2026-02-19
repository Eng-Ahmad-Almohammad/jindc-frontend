"use client";

import { ContentModal } from "@/components";
import { useSubmitToWorkflow, useTopicProcess } from "@/hooks";
import { Button, Tooltip, addToast, useDisclosure } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { Folder, Section, Topic } from "@workspace/types";
import { ConfirmationModal } from "@workspace/ui";
import { Edit2, Send, Trash2 } from "lucide-react";
import React from "react";

export function ContentCardActions({
  resource,
  resourceType,
  parent,
}: {
  resource: Topic | Folder | Section;
  resourceType: "topic" | "section" | "folder";
  parent?: string;
}) {
  const { locale } = useI18n();
  const deleteDisclosure = useDisclosure();
  const editDisclosure = useDisclosure();
  const { mutateAsync, isPending } = useTopicProcess();
  const { mutateAsync: submitToWorkflow, isPending: isSubmitting } =
    useSubmitToWorkflow();
  const queryClient = useQueryClient();

  const { deleteTopic, deleteSection, deleteFolder } = locale.user.topics;
  const { buttons } = locale.common.global;

  const deleteMapping = {
    topic: deleteTopic,
    section: deleteSection,
    folder: deleteFolder,
  };

  const invalidateResourceQueries = async () => {
    const resourceKey = `Get${resourceType
      .charAt(0)
      .toUpperCase()}${resourceType.slice(1)}s`;

    await queryClient.invalidateQueries({
      queryKey: [resourceKey],
    });

    if (resourceType === "topic") {
      await queryClient.invalidateQueries({
        queryKey: ["topics-tree"],
      });
    }

    if (queryClient.refetchQueries) {
      await queryClient.refetchQueries({
        queryKey: [resourceKey],
      });

      if (resourceType === "topic") {
        await queryClient.refetchQueries({
          queryKey: ["topics-tree"],
        });
      }
    }
  };

  const handleDelete = async () => {
    const response = await mutateAsync({
      data: {},
      resourceId: resource?.id || "",
      resourceType,
      processType: "delete",
      resourceMetadataId: resource?.topic_metadata?.id || "",
    });

    if (response?.success) {
      deleteDisclosure.onClose();

      setTimeout(async () => {
        await invalidateResourceQueries();
      }, 500);
    }

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });
  };

  const handleSubmit = async () => {
    const response = await submitToWorkflow({
      resourceType,
      resourceId: resource?.id || "",
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setTimeout(async () => {
        await invalidateResourceQueries();
      }, 500);
    }
  };

  return (
    <section className="flex items-center justify-end gap-2">
      {resource?.status && resource?.status === "draft" && (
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

      {resource?.status &&
        ["draft", "completed"].includes(resource?.status) && (
          <>
            <Tooltip content={buttons?.edit}>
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
            </Tooltip>

            <Tooltip content={buttons?.delete}>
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
            </Tooltip>
          </>
        )}

      <ContentModal
        resource={resource}
        resourceType={resourceType}
        parent={parent}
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
    </section>
  );
}
