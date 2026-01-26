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
import { CustomInput } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";
import { useCreatePlatform } from "@/hooks";
import { addToast } from "@heroui/react";
export function AddModal({
  isOpen,
  onOpenChange,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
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
const { mutateAsync: createPlatform } = useCreatePlatform();
  const onSubmit = async (data: PlatformSchema) => {
    console.log("Platform data:", data);
    // TODO: Add API call to create platform
    const response = await createPlatform({ data: { name_ar: data.name_ar, name_en: data.name_en, url: data.url } });
    if (response?.success) {
      addToast({
        title: response?.message,
        color: "success",
      });
      onOpenChange(false);
      reset();
    }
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
        <ModalHeader>Add Platform</ModalHeader>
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
