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
import { CustomInput } from "@workspace/ui";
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
  const { errorMessages } = locale.user.platformManagement;

  const { mutateAsync: updatePlatform } = useUpdatePlatform();
  const { control, handleSubmit, reset } = useForm<PlatformSchema>({
    mode: "all",
    resolver: zodResolver(platformSchema({ errorMessages })),
  });
  const { editTitle, nameAr, nameEn, url } =
    locale.user.platformManagement.platformModal;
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
    <Modal placement="center" isOpen={isOpen} onOpenChange={onOpenChange}>
      <ModalContent className="px-4 py-2">
        <form onSubmit={handleSubmit(onSubmit)} className="px-4 py-2">
          <ModalHeader>{editTitle}</ModalHeader>
          <ModalBody className="flex flex-col gap-4">
            <CustomInput control={control} name="name_ar" label={nameAr} />
            <CustomInput control={control} name="name_en" label={nameEn} />
            <CustomInput control={control} name="url" label={url} />
          </ModalBody>
          <ModalFooter>
            <Button type="submit" size="sm" color="primary">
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
        </form>
      </ModalContent>
    </Modal>
  );
}
