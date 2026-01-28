"use client";

import { useCreatePolicy, useUpdatePolicy } from "@/hooks";
import { FooterPolicySchema, footerPolicySchema } from "@/schemas";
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
import { Policy } from "@workspace/types";
import { MultilingualInput } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

type PolicyModalProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onClose: () => void;
  policy?: Policy;
  action: "create" | "update";
};

export function PolicyModal({
  isOpen,
  onOpenChange,
  onClose,
  policy,
  action,
}: PolicyModalProps) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();
  const { mutateAsync: createPolicy, isPending: isCreating } =
    useCreatePolicy();

  const { mutateAsync: updatePolicy, isPending: isUpdating } =
    useUpdatePolicy();

  const { control, handleSubmit, reset } = useForm<FooterPolicySchema>({
    resolver: zodResolver(footerPolicySchema({ locale })),
    defaultValues: policy,
  });

  const { buttons } = locale.common.global;
  const { addPolicy, editPolicy, policyTitle, policyDescription } =
    locale.user.footer;

  const onCreate = async (data: FooterPolicySchema) => {
    const response = await createPolicy({ data });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      reset();
      onClose();

      setTimeout(() => {
        queryClient.invalidateQueries({
          queryKey: ["GetPolicies"],
        });
      }, 500);
    }
  };

  const onUpdate = async (data: FooterPolicySchema) => {
    const response = await updatePolicy({
      id: policy?.id || "",
      data,
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    setTimeout(() => {
      queryClient.invalidateQueries({
        queryKey: ["GetInstructions"],
      });
    }, 1000);
  };

  const handleCancel = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      placement="center"
      size="3xl"
      isDismissable={false}
      hideCloseButton
    >
      <ModalContent
        className="w-full h-fit"
        onSubmit={handleSubmit(action === "create" ? onCreate : onUpdate)}
        as="form"
      >
        <ModalHeader className="w-full">
          <h2>{action === "create" ? addPolicy : editPolicy}</h2>
        </ModalHeader>

        <ModalBody className="w-full max-h-[60vh] overflow-y-scroll">
          <MultilingualInput
            control={control}
            nameAr="title_ar"
            nameEn="title_en"
            label={policyTitle}
            variant="bordered"
            inputType="input"
            isRequiredAr
            isRequiredEn
            isDisabled={action === "create" ? isCreating : isUpdating}
            defaultExpandedKeys={["lang"]}
          />

          <MultilingualInput
            control={control}
            nameAr="description_ar"
            nameEn="description_en"
            label={policyDescription}
            variant="bordered"
            inputType="textarea"
            isRequiredAr
            isRequiredEn
            defaultExpandedKeys={["lang"]}
            textareaProps={{
              minRows: 10,
              maxRows: 10,
              minLength: 2,
              maxLength: 5000,
            }}
          />
        </ModalBody>

        <ModalFooter className="w-full flex items-center gap-2">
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
          >
            {buttons?.save}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
