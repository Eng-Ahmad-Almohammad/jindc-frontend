"use client";

import { EMPTY_POLICY_FORM } from "@/constants";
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
import { isUpdateSubmitDisabled } from "@workspace/utils";
import React, { Dispatch, SetStateAction, useEffect } from "react";
import { useForm } from "react-hook-form";

type PolicyModalProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onClose: () => void;
  currentPolicy: Policy | null;
  setCurrentPolicy: Dispatch<SetStateAction<Policy | null>>;
};

export function PolicyModal({
  isOpen,
  onOpenChange,
  onClose,
  currentPolicy,
  setCurrentPolicy,
}: PolicyModalProps) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();
  const { mutateAsync: createPolicy, isPending: isCreating } =
    useCreatePolicy();

  const { mutateAsync: updatePolicy, isPending: isUpdating } =
    useUpdatePolicy();

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isValid },
  } = useForm({
    mode: "all",
    resolver: zodResolver(footerPolicySchema({ locale })),
    defaultValues: EMPTY_POLICY_FORM,
  });

  useEffect(() => {
    if (isOpen) {
      reset(
        currentPolicy
          ? {
              title_ar: currentPolicy.title_ar ?? "",
              title_en: currentPolicy.title_en ?? "",
              description_ar: currentPolicy.description_ar ?? "",
              description_en: currentPolicy.description_en ?? "",
            }
          : EMPTY_POLICY_FORM,
      );
    }
  }, [isOpen, currentPolicy, reset]);

  const { buttons } = locale.common.global;
  const { addPolicy, editPolicy, policyTitle, policyDescription } =
    locale.user.footer;

  const action = currentPolicy ? "update" : "create";

  const saveDisabled = isUpdateSubmitDisabled({
    isEditMode: action === "update",
    hasUnsavedChanges: isDirty,
    isValid,
    isPending: action === "create" ? isCreating : isUpdating,
  });

  const onCreate = async (data: FooterPolicySchema) => {
    const response = await createPolicy({ data });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setCurrentPolicy(null);
      reset(EMPTY_POLICY_FORM);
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
      id: currentPolicy?.id || "",
      data,
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setCurrentPolicy(null);
      reset(EMPTY_POLICY_FORM);
      onClose();

      setTimeout(() => {
        queryClient.invalidateQueries({
          queryKey: ["GetPolicies"],
        });
      }, 500);
    }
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
            inputType="input"
            isRequiredAr
            isRequiredEn
            withCounter
          />

          <MultilingualInput
            control={control}
            nameAr="description_ar"
            nameEn="description_en"
            label={policyDescription}
            inputType="textarea"
            isRequiredAr
            isRequiredEn
            withCounter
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
            isDisabled={saveDisabled}
          >
            {buttons?.save}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
