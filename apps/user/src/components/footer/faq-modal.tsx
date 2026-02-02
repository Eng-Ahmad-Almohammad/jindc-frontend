"use client";

import { useCreateFaq, useUpdateFaq } from "@/hooks";
import { FaqFooterSchema, faqFooterSchema } from "@/schemas";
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
import { Faq } from "@workspace/types";
import { MultilingualInput } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

type FaqModalProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onClose: () => void;
  faq?: Faq;
  action: "create" | "update";
};

export function FaqModal({
  isOpen,
  onOpenChange,
  onClose,
  faq,
  action,
}: FaqModalProps) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();

  const { mutateAsync: createFaq, isPending: isCreating } = useCreateFaq();
  const { mutateAsync: updateFaq, isPending: isUpdating } = useUpdateFaq();

  const { control, handleSubmit, reset } = useForm<FaqFooterSchema>({
    resolver: zodResolver(faqFooterSchema({ locale })),
    defaultValues: faq,
  });

  const { buttons } = locale.common.global;
  const { addFaq, editFaq, question, answer } = locale.user.footer;

  const onCreate = async (data: FaqFooterSchema) => {
    const response = await createFaq({ data });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      reset({
        question_ar: "",
        question_en: "",
        answer_ar: "",
        answer_en: "",
      });
      onClose();

      setTimeout(() => {
        queryClient.invalidateQueries({
          queryKey: ["GetFaqs"],
        });
      }, 500);
    }
  };

  const onUpdate = async (data: FaqFooterSchema) => {
    const response = await updateFaq({
      id: faq?.id || "",
      data,
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      reset({
        question_ar: "",
        question_en: "",
        answer_ar: "",
        answer_en: "",
      });
      onClose();

      setTimeout(() => {
        queryClient.invalidateQueries({
          queryKey: ["GetFaqs"],
        });
      }, 500);
    }
  };

  const handleCancel = () => {
    reset({
      question_ar: "",
      question_en: "",
      answer_ar: "",
      answer_en: "",
    });
    onClose();
  };

  const isSubmitting = action === "create" ? isCreating : isUpdating;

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
          <h2>{action === "create" ? addFaq : editFaq}</h2>
        </ModalHeader>

        <ModalBody className="w-full max-h-[60vh] overflow-y-scroll">
          <MultilingualInput
            control={control}
            nameAr="question_ar"
            nameEn="question_en"
            label={question}
            variant="bordered"
            inputType="input"
            isRequiredAr
            isRequiredEn
            withCounter
            withAccordion={false}
            isDisabled={isSubmitting}
            defaultExpandedKeys={["lang"]}
            inputProps={{
              minLength: 2,
              maxLength: 500,
            }}
          />

          <MultilingualInput
            control={control}
            nameAr="answer_ar"
            nameEn="answer_en"
            label={answer}
            variant="bordered"
            inputType="textarea"
            isRequiredAr
            isRequiredEn
            withCounter
            withAccordion={false}
            isDisabled={isSubmitting}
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
            size="sm"
            onPress={handleCancel}
            isDisabled={isSubmitting}
          >
            {buttons?.cancel}
          </Button>

          <Button
            type="submit"
            color="primary"
            size="sm"
            isLoading={isSubmitting}
            isDisabled={isSubmitting}
          >
            {buttons?.save}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
