"use client";
import { useUpdatePlatform } from "@/hooks";
import { PlatformSchema, platformSchema } from "@/schemas";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import { addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { Platform } from "@workspace/types";
import { CustomInput, MultilingualInput } from "@workspace/ui";
import { isUpdateSubmitDisabled } from "@workspace/utils";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export function EditModal({
  isOpen,
  onOpenChange,
  platform,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  platform?: Platform | null;
}) {
  const { locale } = useI18n();
  const { buttons } = locale.common.global;

  const { mutateAsync: updatePlatform, isPending } = useUpdatePlatform();

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isValid },
  } = useForm({
    mode: "all",
    resolver: zodResolver(platformSchema({ locale })),
  });

  const saveDisabled = isUpdateSubmitDisabled({
    isEditMode: true,
    hasUnsavedChanges: isDirty,
    isValid,
    isPending,
  });

  const { editTitle, url, name } = locale.user.platformManagement.platformModal;

  useEffect(() => {
    if (platform) {
      reset({
        name_ar: platform.name_ar,
        name_en: platform.name_en,
        url: platform.url,
      });
    }
  }, [platform, reset]);

  const onSubmit = async (data: PlatformSchema) => {
    const response = await updatePlatform({
      id: platform?.id ?? "",
      data: { name_ar: data.name_ar, name_en: data.name_en, url: data.url },
    });

    if (response?.success) {
      addToast({
        title: response?.message,
        color: "success",
      });
      onOpenChange(false);
      reset();
    } else {
      addToast({
        title: response?.message,
        color: "danger",
      });
    }
    onOpenChange(false);
    reset();
  };

  const handleCancel = () => {
    onOpenChange(false);
    reset();
  };

  return (
    <Modal
      size="3xl"
      placement="center"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
    >
      <ModalContent
        className="px-4 py-2"
        as="form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader>{editTitle}</ModalHeader>

        <ModalBody className="flex flex-col">
          <MultilingualInput
            containerClassName="grid grid-cols-2  gap-y-0"
            control={control}
            nameAr="name_ar"
            nameEn="name_en"
            label={name}
            isRequiredAr
            isRequiredEn
            inputType="input"
            inputProps={{
              maxLength: 500,
            }}
            withCounter
          />

          <CustomInput
            control={control}
            classNames={{
              label: "font-bold",
            }}
            name="url"
            label={url}
          />
        </ModalBody>

        <ModalFooter>
          <Button
            type="submit"
            size="sm"
            color="primary"
            isLoading={isPending}
            isDisabled={saveDisabled}
          >
            {buttons?.save}
          </Button>

          <Button
            type="button"
            size="sm"
            color="danger"
            variant="ghost"
            onPress={handleCancel}
          >
            {buttons?.cancel}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
