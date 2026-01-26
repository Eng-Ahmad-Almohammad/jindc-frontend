"use client";
import { PlatformSchema, platformSchema } from "@/schemas";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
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

  const { control, handleSubmit, reset } = useForm<PlatformSchema>({
    mode: "all",
    resolver: zodResolver(platformSchema()),
    defaultValues: {
      name_ar: "",
      name_en: "",
      url: "",
    },
  });

  useEffect(() => {
    if (platform) {
      reset({
        name_ar: platform.name_ar,
        name_en: platform.name_en,
        url: platform.url,
      });
    }
  }, [platform, reset]);

  const onSubmit = (data: PlatformSchema) => {
    console.log("Platform data:", data);
    console.log("Platform ID:", platform?.id);
    // TODO: Add API call to update platform
    onOpenChange(false);
    reset();
  };

  const handleCancel = () => {
    onOpenChange(false);
    reset();
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <ModalContent
        as="form"
        onSubmit={handleSubmit(onSubmit)}
        className="px-4 py-2"
      >
        <ModalHeader>Edit Platform</ModalHeader>
        <ModalBody className="flex flex-col gap-4">
          <CustomInput
            control={control}
            name="name_ar"
            label="الاسم بالعربية"
            isRequired
          />
          <CustomInput
            control={control}
            name="name_en"
            label="Name English"
            isRequired
          />
          <CustomInput
            control={control}
            name="url"
            label="URL"
            isRequired
            type="url"
          />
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
      </ModalContent>
    </Modal>
  );
}
