"use client";

import {
  useGetWorkflowStepDeadlineConfig,
  useHandleWorkflowStepDeadline,
} from "@/hooks";
import { WorkflowStepFormSchema, workflowStepFormSchema } from "@/schemas";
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
import { WorkflowStep } from "@workspace/types";
import { CustomInput } from "@workspace/ui";
import { isUpdateSubmitDisabled } from "@workspace/utils";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export function WorkflowStepEditModal({
  step,
  isOpen,
  canWrite = true,
  onOpenChange,
}: {
  step: WorkflowStep | null;
  isOpen: boolean;
  canWrite?: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { locale } = useI18n();
  const { workflowId } = useParams();

  const queryClient = useQueryClient();
  const {
    data: deadlineConfigData,
    isSuccess,
    isLoading: isLoadingDeadlineConfig,
  } = useGetWorkflowStepDeadlineConfig({
    workflowId: (workflowId as string) ?? "",
    stepId: step?.id ?? "",
  });
  const { mutateAsync: handleWorkflowStepDeadline, isPending: isUpdating } =
    useHandleWorkflowStepDeadline();

  const existingRecord = deadlineConfigData?.data?.results?.[0];

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isValid },
  } = useForm({
    mode: "all",
    resolver: zodResolver(workflowStepFormSchema({ locale })),
    defaultValues: {
      required_days: "0",
    },
  });

  useEffect(() => {
    if (isSuccess && step) {
      reset({
        required_days: existingRecord?.required_days?.toString() ?? "0",
      });
    }
  }, [isSuccess, step, existingRecord?.required_days, reset]);

  const onSubmit = async (data: WorkflowStepFormSchema) => {
    if (!canWrite) return;

    const isCreate = !existingRecord;

    const response = await handleWorkflowStepDeadline({
      stepDeadlineConfigId: existingRecord?.id,
      data: {
        workflow: workflowId as string,
        step: step?.id ?? "",
        required_days: Number(data.required_days),
      },
      isCreate,
    });

    if (response?.success) {
      onOpenChange(false);

      setTimeout(() => {
        queryClient.invalidateQueries({
          queryKey: ["GetWorkflowSteps"],
        });
        queryClient.invalidateQueries({
          queryKey: ["GetWorkflowStepDetails", step?.id],
        });
        queryClient.invalidateQueries({
          queryKey: ["GetWorkflowStepDeadlineConfig", workflowId, step?.id],
        });
      }, 500);
    }

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });
  };

  const { workflowStep } = locale.user.servicesSettings;
  const { buttons } = locale.common.global;

  const isPatchUpdate = Boolean(existingRecord);

  const saveDisabled = isUpdateSubmitDisabled({
    isEditMode: isPatchUpdate,
    hasUnsavedChanges: isDirty,
    isValid,
    isPending: isUpdating,
  });

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      placement="center"
      isDismissable={!isUpdating}
      hideCloseButton={false}
      size="md"
    >
      <ModalContent
        className="w-full h-fit"
        as="form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <ModalHeader>{workflowStep.editTitle}</ModalHeader>

        <ModalBody className="flex flex-col gap-4">
          <CustomInput
            control={control}
            name="required_days"
            label={workflowStep.requiredDays}
            isDisabled={isUpdating || isLoadingDeadlineConfig || !canWrite}
            isRequired={false}
          />
        </ModalBody>

        <ModalFooter>
          <Button
            size="sm"
            type="button"
            variant="ghost"
            color="danger"
            onPress={() => onOpenChange(false)}
            isDisabled={isUpdating || isLoadingDeadlineConfig}
          >
            {buttons.cancel}
          </Button>

          <Button
            size="sm"
            type="submit"
            color="primary"
            isLoading={isUpdating}
            isDisabled={
              saveDisabled || isLoadingDeadlineConfig || !canWrite
            }
          >
            {buttons.save}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
