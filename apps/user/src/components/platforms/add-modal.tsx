"use client";
import { useCreatePlatform } from "@/hooks";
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
  const { platformModal, errorMessages } = locale.user.platformManagement;
  const { control, handleSubmit, reset } = useForm({
    mode: "all",
    resolver: zodResolver(platformSchema({ errorMessages })),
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
      size="lg"
      placement="center"
      onOpenChange={handleOpenChange}
    >
      <ModalContent>
        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="px-4 py-2"
        >
          <ModalHeader>{platformModal.addTitle}</ModalHeader>
          <ModalBody className="flex flex-col gap-4">
            <MultilingualInput
              withAccordion={false}
              control={control}
              nameAr="name_ar"
              nameEn="name_en"
              label={platformModal.nameAr}
              isRequiredAr
              isRequiredEn
              inputType="input"
              classNames={{
                label: "opacity-none",
              }}
            />
           
            <CustomInput
              control={control}
              name="url"
              label={platformModal.url}
              isRequired
              placeholder="https://www.example.com"
            />
          </ModalBody>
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
        </form>
      </ModalContent>
    </Modal>
  );
}
