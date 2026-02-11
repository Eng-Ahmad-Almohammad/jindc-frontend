"use client";

import { useTopicProcess } from "@/hooks";
import {
  ContentSchema,
  FolderSchema,
  contentSchema,
  folderSchema,
} from "@/schemas";
import {
  Button,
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
import { IconPicker, MultilingualInput, TopicChip } from "@workspace/ui";
import React, { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";

const defaultFormValues: ContentSchema = {
  name_ar: "",
  name_en: "",
  description_ar: "",
  description_en: "",
  metadata: { icon: "smile" },
};

export function ContentModal({
  resourceType,
  resource,
  ...props
}: Omit<ModalProps, "children" | "resource"> & {
  resource?: Topic | Folder | Section;
  resourceType: "topic" | "section" | "folder";
}) {
  const { locale, lang } = useI18n();
  const { mutateAsync, isPending } = useTopicProcess();
  const queryClient = useQueryClient();

  const { buttons } = locale.common.global;
  const { addNewTopic, addNewSubTopic, addNewFolder, addNewTopicForm } =
    locale.user.topics;

  const { control, handleSubmit, reset, setValue } = useForm<
    ContentSchema | FolderSchema
  >({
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
      Object.entries(resource).forEach(([key, value]) => {
        if (key === "topic_metadata") setValue("metadata.icon", value?.icon);
        else setValue(key as keyof ContentSchema & FolderSchema, value);
      });
    } else {
      reset(defaultFormValues);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resource]);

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

  const handleTreeProcess = async (data: ContentSchema | FolderSchema) => {
    const response = await mutateAsync({
      data,
      resourceId: resource?.id || undefined,
      resourceType,
      processType: resource?.id ? "update" : "create",
      resourceMetadataId: resource?.topic_metadata?.id || undefined,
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
      <ModalContent
        className="px-4 py-2"
        as="form"
        onSubmit={handleSubmit(handleTreeProcess)}
      >
        <ModalHeader className="flex items-center gap-2">
          <p>{title}</p>
          {resource?.id && <TopicChip type={resourceType} />}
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
            defaultExpandedKeys={["lang"]}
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
                defaultExpandedKeys={["lang"]}
                textareaProps={{
                  maxLength: 500,
                }}
                withCounter
              />

              <IconPicker
                control={control}
                name="metadata.icon"
                label={addNewTopicForm?.icon}
                defaultIcon="smile"
              />
            </>
          )}
        </ModalBody>

        <ModalFooter>
          <Button isLoading={isPending} type="submit" size="sm" color="primary">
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
