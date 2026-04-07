"use client";

import { ContentModal } from "@/components";
import {
  useContentProcess,
  useGetTreeRange,
  useSubmitToWorkflow,
} from "@/hooks";
import { Button, Tooltip, addToast, useDisclosure } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { localize, useI18n } from "@workspace/i18n";
import { Folder, Section, Topic } from "@workspace/types";
import { ConfirmationModal } from "@workspace/ui";
import { Edit2, Send, Trash2 } from "lucide-react";
import React, { useMemo } from "react";

export function ContentCardActions({
  resource,
  resourceType,
  parent,
}: {
  resource: Topic | Folder | Section;
  resourceType: "topic" | "section" | "folder";
  parent?: string;
}) {
  const { lang, locale } = useI18n();
  const deleteDisclosure = useDisclosure();
  const editDisclosure = useDisclosure();
  const { mutateAsync, isPending } = useContentProcess();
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

  const treeRangeFrom =
    resourceType === "topic" ? 1 : resourceType === "section" ? 2 : 3;
  const treeRangeTo =
    resourceType === "topic" ? 2 : resourceType === "section" ? 3 : 4;

  const { data: treeRangeData } = useGetTreeRange({
    params: {
      from: treeRangeFrom,
      to: treeRangeTo,
      node_id: resource?.id,
    },
    enabled: deleteDisclosure.isOpen && !!resource?.id,
  });

  const childrenToDelete = useMemo(() => {
    const root = treeRangeData?.data;
    if (!root || Array.isArray(root)) return [];

    type DirectDeleteItem = {
      id: string;
      type: "section" | "folder" | "dataset" | "dashboard" | "kpi";
      name: string;
    };

    const rootNode = root as Topic & Record<string, unknown>;
    const directSections = (rootNode.sections ||
      rootNode.children_hierarchy ||
      []) as Array<Record<string, unknown>>;
    const directFolders = (rootNode.folders || []) as Array<
      Record<string, unknown>
    >;
    const directDatasets = (rootNode.datasets || []) as Array<
      Record<string, unknown>
    >;
    const directDashboards = (rootNode.dashboards || []) as Array<
      Record<string, unknown>
    >;
    const directKpis = (rootNode.kpis || []) as Array<Record<string, unknown>>;

    const toItems = ({
      nodes,
      type,
    }: {
      nodes: Array<Record<string, unknown>>;
      type: DirectDeleteItem["type"];
    }): DirectDeleteItem[] =>
      nodes
        .filter((node) => !!node?.id)
        .map((node) => ({
          id: node.id as string,
          type,
          name: localize({ object: node, lang, key: "name" }) || "",
        }));

    return [
      ...toItems({ nodes: directSections, type: "section" }),
      ...toItems({ nodes: directFolders, type: "folder" }),
      ...toItems({ nodes: directDatasets, type: "dataset" }),
      ...toItems({ nodes: directDashboards, type: "dashboard" }),
      ...toItems({ nodes: directKpis, type: "kpi" }),
    ];
  }, [lang, treeRangeData?.data]);

  const baseDescription = deleteMapping[resourceType]?.description;
  const childrenHeading = deleteMapping[resourceType]?.childrenHeading;

  const childrenDisclosureText = (
    deleteMapping[resourceType] as { childrenDisclosure?: string }
  )?.childrenDisclosure;
  const shouldShowChildrenDisclosure = resourceType !== "folder";

  const getChildTypeLabel = (
    type: "section" | "folder" | "dataset" | "dashboard" | "kpi",
  ) => {
    if (type === "section") return locale.user.topics.subTopic;
    if (type === "folder") return locale.user.topics.folder;
    if (type === "dataset") return locale.user.home.routes.datasets;
    if (type === "dashboard") return locale.user.home.routes.dashboards;
    return locale.user.topics.tabs.kpis;
  };

  const deleteContent: React.ReactNode =
    childrenHeading && childrenToDelete.length ? (
      <div className="flex flex-col gap-3">
        <p>{baseDescription}</p>
        <p className="text-sm font-medium text-default-500">
          {childrenHeading}
        </p>
        <ul className="list-disc list-inside flex flex-col gap-1">
          {childrenToDelete.map((child, idx) => {
            return (
              <li key={child.id ?? idx} className="text-sm">
                {child.name}{" "}
                <span className="text-xs text-default-500">
                  ({getChildTypeLabel(child.type)})
                </span>
              </li>
            );
          })}
        </ul>
        {childrenDisclosureText && shouldShowChildrenDisclosure && (
          <p className="text-xs text-default-500">{childrenDisclosureText}</p>
        )}
      </div>
    ) : (
      baseDescription
    );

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
      title: response?.success
        ? locale.toasts.SUCCEEDED
        : locale.toasts.ERROR_OCCURRED,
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
        content={deleteContent as unknown as string}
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
