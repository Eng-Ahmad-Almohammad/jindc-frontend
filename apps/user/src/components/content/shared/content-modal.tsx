"use client";

import { useContentProcess } from "@/hooks";
import {
  ContentSchema,
  FolderSchema,
  contentSchema,
  folderSchema,
} from "@/schemas";
import {
  Button,
  Checkbox,
  Divider,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalProps,
  addToast,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { localize, useI18n } from "@workspace/i18n";
import { Folder, Section, Topic } from "@workspace/types";
import { ContentNodeChip, IconPicker, MultilingualInput } from "@workspace/ui";
import { isUpdateSubmitDisabled } from "@workspace/utils";
import React, { useEffect, useMemo } from "react";
import { Control, Controller, useForm } from "react-hook-form";

const defaultFormValues: ContentSchema = {
  name_ar: "",
  name_en: "",
  description_ar: "",
  description_en: "",
  metadata: { icon: "smile" },
};

const emptyFolderValues: FolderSchema = {
  name_ar: "",
  name_en: "",
};

function buildContentModalDefaults({
  resourceType,
  resource,
}: {
  resourceType: "topic" | "section" | "folder";
  resource: Topic | Folder | Section;
}): ContentSchema | FolderSchema {
  if (resourceType === "folder") {
    const f = resource as Folder;
    return {
      name_ar: f.name_ar ?? "",
      name_en: f.name_en ?? "",
    };
  }
  if (resourceType === "section") {
    const s = resource as Section;
    const icon =
      s.topic_metadata?.icon ??
      s.section_metadata?.icon ??
      s.metadata?.icon ??
      "smile";
    return {
      name_ar: s.name_ar ?? "",
      name_en: s.name_en ?? "",
      description_ar: s.description_ar ?? "",
      description_en: s.description_en ?? "",
      metadata: {
        icon,
        isMinistryPlanningIndicator:
          s.section_metadata?.section_role === "ministry_planning_indicators",
      },
    };
  }
  const t = resource as Topic;
  const icon = t.topic_metadata?.icon ?? t.metadata?.icon ?? "smile";
  return {
    name_ar: t.name_ar ?? "",
    name_en: t.name_en ?? "",
    description_ar: t.description_ar ?? "",
    description_en: t.description_en ?? "",
    metadata: { icon },
  };
}

export function ContentModal({
  resourceType,
  resource,
  parent,
  ...props
}: Omit<ModalProps, "children" | "resource"> & {
  resource?: Topic | Folder | Section;
  resourceType: "topic" | "section" | "folder";
  parent?: string;
}) {
  const { locale, lang } = useI18n();
  const { mutateAsync, isPending } = useContentProcess();
  const queryClient = useQueryClient();

  const { buttons } = locale.common.global;
  const { addNewTopic, addNewSubTopic, addNewFolder, addNewTopicForm } =
    locale.user.topics;

  const {
    control,
    reset,
    getValues,
    formState: { isDirty, isValid },
  } = useForm({
    mode: "all",
    resolver: zodResolver(
      resourceType === "folder"
        ? folderSchema({ locale })
        : contentSchema({ locale }),
    ),
    defaultValues: defaultFormValues,
  });

  useEffect(() => {
    if (resource) {
      reset(
        buildContentModalDefaults({ resourceType, resource }) as
          | ContentSchema
          | FolderSchema,
      );
    } else {
      reset(resourceType === "folder" ? emptyFolderValues : defaultFormValues);
    }
  }, [resource, resourceType, reset]);

  const isEditMode = Boolean(resource?.id);
  const saveDisabled = isUpdateSubmitDisabled({
    isEditMode,
    hasUnsavedChanges: isDirty,
    isValid,
    isPending,
  });

  const title = useMemo(() => {
    if (resource?.id) {
      return localize({
        object: resource,
        lang,
        key: "name",
      });
    } else if (resourceType === "topic") {
      return addNewTopic;
    } else if (resourceType === "section") {
      return addNewSubTopic;
    } else {
      return addNewFolder;
    }
  }, [resource, lang, resourceType, addNewTopic, addNewSubTopic, addNewFolder]);

  const handleTreeProcess = async () => {
    const data: Partial<ContentSchema> | Partial<FolderSchema> =
      resourceType === "folder"
        ? (getValues() as FolderSchema)
        : (() => {
            const values = getValues() as ContentSchema;

            const metadata = {
              icon: values.metadata.icon,
              ...(resourceType === "section" && {
                section_role: values?.metadata?.isMinistryPlanningIndicator
                  ? "ministry_planning_indicators"
                  : "standard",
              }),
            };

            return { ...values, metadata };
          })();

    const oldData =
      resource?.id && resourceType === "section"
        ? (buildContentModalDefaults({
            resourceType,
            resource,
          }) as ContentSchema)
        : undefined;

    const response = await mutateAsync({
      data,
      oldData,
      resourceId: resource?.id || undefined,
      parent,
      resourceType,
      processType: resource?.id ? "update" : "create",
      resourceMetadataId:
        {
          section: (resource as Section)?.section_metadata?.id || undefined,
          topic: (resource as Topic)?.topic_metadata?.id || undefined,
          folder: undefined,
        }[resourceType] || undefined,
    });

    if (response?.success) {
      reset(defaultFormValues);
      if (props?.onClose) props?.onClose();

      const resourceKey = `Get${resourceType
        .charAt(0)
        .toUpperCase()}${resourceType.slice(1)}s`;

      setTimeout(async () => {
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
      }, 500);
    }

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) reset(defaultFormValues);
    props.onOpenChange?.(open);
  };

  return (
    <Modal
      size="2xl"
      placement="center"
      {...props}
      isDismissable={false}
      onOpenChange={handleOpenChange}
    >
      <ModalContent className="px-4 py-2">
        <ModalHeader className="flex items-center gap-2">
          <p>{title}</p>
          {resource?.id && <ContentNodeChip type={resourceType} />}
        </ModalHeader>

        <Divider />

        <ModalBody className="flex flex-col gap-3 overflow-y-scroll max-h-[60vh]">
          <MultilingualInput
            control={control}
            nameAr="name_ar"
            nameEn="name_en"
            label={addNewTopicForm?.name}
            inputType="input"
            isRequiredAr
            isRequiredEn
            inputProps={{
              maxLength: 100,
            }}
            withCounter
          />

          {resourceType !== "folder" && (
            <>
              <MultilingualInput
                control={control}
                inputType="textarea"
                nameAr="description_ar"
                nameEn="description_en"
                label={addNewTopicForm?.description}
                isRequiredAr
                isRequiredEn
                textareaProps={{
                  maxLength: 500,
                }}
                withCounter
              />

              <IconPicker<ContentSchema>
                control={control as unknown as Control<ContentSchema>}
                name="metadata.icon"
                label={addNewTopicForm?.icon}
                defaultIcon="smile"
              />
            </>
          )}

          {resourceType === "section" && (
            <Controller
              control={control as unknown as Control<ContentSchema>}
              name="metadata.isMinistryPlanningIndicator"
              render={({ field: { value, onChange } }) => (
                <Checkbox
                  size="lg"
                  className="mt-4"
                  isSelected={value}
                  onValueChange={onChange}
                >
                  {addNewTopicForm?.sectionRoleMinistryPlanning}
                </Checkbox>
              )}
            />
          )}
        </ModalBody>

        <ModalFooter>
          <Button
            isLoading={isPending}
            type="button"
            onPress={handleTreeProcess}
            size="sm"
            color="primary"
            isDisabled={saveDisabled}
          >
            {buttons?.save}
          </Button>

          <Button
            isDisabled={isPending}
            disabled={isPending}
            type="button"
            size="sm"
            color="danger"
            variant="ghost"
            onPress={() => {
              reset(defaultFormValues);
              props?.onClose?.();
            }}
          >
            {buttons?.cancel}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
