"use client";

import { useCreateSocialMediaLink, useUpdateSocialMediaLink } from "@/hooks";
import {
  FooterSocialMediaLinkSchema,
  footerSocialMediaLinkSchema,
} from "@/schemas";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  addToast,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { SocialMediaLink } from "@workspace/types";
import { CustomInput, IconPicker } from "@workspace/ui";
import { isUpdateSubmitDisabled } from "@workspace/utils";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

type SocialMediaLinkModalProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onClose: () => void;
  link?: SocialMediaLink;
  action: "create" | "update";
};

export function SocialMediaLinkModal({
  isOpen,
  onOpenChange,
  onClose,
  link,
  action,
}: SocialMediaLinkModalProps) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();
  const { mutateAsync: createLink, isPending: isCreating } =
    useCreateSocialMediaLink();

  const { mutateAsync: updateLink, isPending: isUpdating } =
    useUpdateSocialMediaLink();

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isValid },
  } = useForm<FooterSocialMediaLinkSchema>({
    mode: "all",
    resolver: zodResolver(footerSocialMediaLinkSchema({ locale })),
    defaultValues: {
      icon: "link",
      url: "",
    },
  });

  useEffect(() => {
    if (!isOpen) return;
    if (action === "update" && link) {
      reset({
        icon: link.icon ?? "link",
        url: link.url ?? "",
      });
    } else if (action === "create") {
      reset({
        icon: "link",
        url: "",
      });
    }
  }, [isOpen, action, link, reset]);

  const { buttons } = locale.common.global;
  const {
    addSocialMediaLink,
    editSocialMediaLink,
    socialMediaLinkUrl,
    socialMediaLinkIcon,
  } = locale.user.footer;

  const onCreate = async (data: FooterSocialMediaLinkSchema) => {
    const response = await createLink({ data });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      reset();
      onClose();

      setTimeout(() => {
        queryClient.invalidateQueries({
          queryKey: ["GetSocialMediaLinks"],
        });
      }, 500);
    }
  };

  const onUpdate = async (data: FooterSocialMediaLinkSchema) => {
    const response = await updateLink({
      id: link?.id || "",
      data,
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      onClose();

      setTimeout(() => {
        queryClient.invalidateQueries({
          queryKey: ["GetSocialMediaLinks"],
        });
      }, 500);
    }
  };

  const handleCancel = () => {
    reset();
    onClose();
  };

  const saveDisabled = isUpdateSubmitDisabled({
    isEditMode: action === "update",
    hasUnsavedChanges: isDirty,
    isValid,
    isPending: action === "create" ? isCreating : isUpdating,
  });

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      placement="center"
      size="2xl"
      isDismissable={false}
      hideCloseButton
    >
      <ModalContent
        className="w-full h-fit"
        onSubmit={handleSubmit(action === "create" ? onCreate : onUpdate)}
        as="form"
      >
        <ModalHeader className="w-full">
          <h2>
            {action === "create" ? addSocialMediaLink : editSocialMediaLink}
          </h2>
        </ModalHeader>

        <ModalBody className="w-full flex flex-col gap-4">
          <CustomInput
            control={control}
            name="url"
            label={socialMediaLinkUrl}
            placeholder={socialMediaLinkUrl}
            variant="bordered"
            dir="ltr"
            isDisabled={action === "create" ? isCreating : isUpdating}
          />

          <IconPicker
            control={control}
            name="icon"
            label={socialMediaLinkIcon}
            defaultIcon="link"
          />
        </ModalBody>

        <ModalFooter className="w-full flex gap-2">
          <Button
            type="button"
            variant="ghost"
            color="default"
            onPress={handleCancel}
            isDisabled={action === "create" ? isCreating : isUpdating}
          >
            {buttons?.cancel}
          </Button>

          <Button
            type="submit"
            color="primary"
            isLoading={action === "create" ? isCreating : isUpdating}
            isDisabled={saveDisabled}
          >
            {buttons?.save}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
