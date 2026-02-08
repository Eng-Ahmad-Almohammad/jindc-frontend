"use client";

import { useCreatePlatform } from "@/hooks";
import { PlatformSchema, platformSchema } from "@/schemas";
import {
  Button,
  Divider,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import { addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import { CustomInput, MultilingualInput } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

export function AddModal({
  isOpen,
  onOpenChange,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { locale } = useI18n();
  const { platformModal } = locale.user.platformManagement;

  const { control, handleSubmit, reset } = useForm({
    mode: "all",
    resolver: zodResolver(platformSchema({ locale })),
  });

  const { mutateAsync: createPlatform } = useCreatePlatform();

  const onSubmit = (data: PlatformSchema) => {
    createPlatform({ data }).then((response) => {
      if (response?.success) {
        addToast({
          title: response?.message,
          color: "success",
        });
      } else {
        addToast({
          title: response?.message,
          color: "danger",
        });
      }
    });
    onOpenChange(false);
    reset();
  };

  const handleCancel = () => {
    onOpenChange(false);
    reset();
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      reset();
    }
    onOpenChange(open);
  };

  return (
    <Modal
      isOpen={isOpen}
      size="3xl"
      placement="center"
      onOpenChange={handleOpenChange}
    >
      <ModalContent
        className="px-0 py-2"
        as="form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader className="text-xl font-bold">
          {platformModal.addTitle}
        </ModalHeader>

        <Divider />

        <ModalBody className="flex flex-col">
          <MultilingualInput
            containerClassNames="grid grid-cols-2  gap-y-0 "
            withAccordion={false}
            control={control}
            nameAr="name_ar"
            nameEn="name_en"
            label={platformModal.name}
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
            name="url"
            label={platformModal.url}
            classNames={{
              label: "font-bold",
            }}
            isRequired
            placeholder="https://www.example.com"
            dir="ltr"
          />
        </ModalBody>

        <Divider />

        <ModalFooter>
          <Button type="submit" size="sm" color="primary">
            {platformModal.save}
          </Button>

          <Button
            type="button"
            size="sm"
            color="danger"
            variant="ghost"
            onPress={handleCancel}
          >
            {platformModal.cancel}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
