"use client";
import { ActionFooter, Logs, TypeDetailsCard, ViewHeader } from "@/components";
import type { PoolDetailsVariant } from "@/hooks";
import {
  useApplicationsAction,
  useClaimApplication,
  useGetPoolDetails,
  useGetWorkflowInstanceDetails,
} from "@/hooks";
import { applicationNotesSchema } from "@/schemas";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Skeleton,
  addToast,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import type { ReviewPoolDetail } from "@workspace/types";
import { CustomTextarea } from "@workspace/ui";
import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";

export function ApplicationView({
  icon,
  id,
  variant,
  onClose,
}: {
  icon: React.ReactNode;
  id: string;
  variant: PoolDetailsVariant;
  onClose: () => void;
}) {
  const { locale } = useI18n();
  const { applixationViewDetails, notes } = locale.user.applications;
  const [detailsVariant, setDetailsVariant] =
    useState<PoolDetailsVariant>(variant);
  const usesWorkflowInstanceDetails =
    variant === "inquiries" || variant === "completed";
  const isReadOnlyInstanceList =
    variant === "inquiries" || variant === "completed";
  const { data: poolDetailsFromPool, isPending: isPoolPending } =
    useGetPoolDetails({
      id,
      variant:
        detailsVariant === "inquiries" || detailsVariant === "completed"
          ? "review-pool"
          : detailsVariant,
      enabled: !usesWorkflowInstanceDetails,
    });
  const { data: poolDetailsFromInstance, isPending: isInstancePending } =
    useGetWorkflowInstanceDetails({
      id,
      enabled: usesWorkflowInstanceDetails,
    });
  const poolDetails = usesWorkflowInstanceDetails
    ? poolDetailsFromInstance
    : poolDetailsFromPool;
  const isPending = usesWorkflowInstanceDetails
    ? isInstancePending
    : isPoolPending;
  const { mutateAsync: claimOrUnclaim, isPending: isClaimPending } =
    useClaimApplication();
  const { mutateAsync: takeAction } = useApplicationsAction();
  const mainDetails = poolDetails?.data ?? null;
  const contentDetail = poolDetails?.data?.content_object_detail ?? null;
  const isAssigned = poolDetails?.data?.assignment_status === "assigned";
  const actions = poolDetails?.data?.available_actions ?? [];
  const formRef = useRef<HTMLFormElement>(null);
  const pendingActionIdRef = useRef<string | null>(null);
  const { control, handleSubmit, getValues, setValue, setError } = useForm<
    z.infer<ReturnType<typeof applicationNotesSchema>>
  >({
    resolver: zodResolver(applicationNotesSchema({ locale })),
    defaultValues: {
      notes: "",
      directorate_id: "",
      department_id: "",
    },
  });

  useEffect(() => {
    const inferred =
      (contentDetail as Record<string, unknown> | null)?.["directorate_id"] ??
      (contentDetail as Record<string, unknown> | null)?.["directorate"] ??
      null;
    if (typeof inferred !== "string" || !inferred) return;
    const current = getValues().directorate_id;
    if (current) return;
    setValue("directorate_id", inferred);
  }, [contentDetail, getValues, setValue]);

  useEffect(() => {
    const inferred =
      (contentDetail as Record<string, unknown> | null)?.["department_id"] ??
      (contentDetail as Record<string, unknown> | null)?.["department"] ??
      null;
    if (typeof inferred !== "string" || !inferred) return;
    const current = getValues().department_id;
    if (current) return;
    setValue("department_id", inferred);
  }, [contentDetail, getValues, setValue]);
  const handleClaim = async () => {
    try {
      await claimOrUnclaim({ instanceId: id, action: "claim" });
      // After claiming, switch to the \"assigned\" details endpoint
      // so the popup reloads with assignment actions and notes textarea.
      setDetailsVariant("assigned");
    } catch {
      // Error handled by API / toast
    }
  };
  const handleUnClaim = async () => {
    try {
      await claimOrUnclaim({ instanceId: id, action: "unclaim" });
      onClose();
    } catch {
      // Error handled by API / toast
    }
  };

  const onSubmitAction = handleSubmit(async (values) => {
    const actionId = pendingActionIdRef.current ?? actions[0]?.id ?? null;
    if (!actionId) return;
    pendingActionIdRef.current = null;
    try {
      const action = actions.find((a) => a.id === actionId) ?? null;
      const capabilities = action?.payload_capabilities ?? [];
      const canChangeDirectorate = capabilities.includes(
        "can_change_directorate",
      );
      const canSubmitDepartment = capabilities.includes(
        "can_submit_department",
      );
      const canSubmitOutput = capabilities.includes("can_submit_output");
      const requiredFields = action?.payload_required_fields ?? [];
      const requiresFilledExcelFiles =
        requiredFields.includes("filled_excel_files");

      if (canSubmitDepartment && !values.department_id) {
        setError("department_id", {
          type: "required",
          message: locale.user.applications.errorMessages.departmentRequired,
        });
        return;
      }

      const outputAttachments =
        (values.output_attachments as File[] | undefined) ?? [];
      const outputExistingAttachments =
        (values.output_existing_attachments as string[] | undefined) ?? [];
      const outputText = values.output_text ?? "";
      if (
        canSubmitOutput &&
        !outputText &&
        outputAttachments.length === 0 &&
        outputExistingAttachments.length === 0
      ) {
        setError("output_text", {
          type: "required",
          message: locale.user.applications.errorMessages.required,
        });
        return;
      }

      const officerFiles =
        (values.officer_files as File[] | undefined) ?? [];
      if (requiresFilledExcelFiles && officerFiles.length === 0) {
        setError("officer_files", {
          type: "required",
          message: locale.user.applications.errorMessages.required,
        });
        return;
      }

      const response = await takeAction({
        instanceId: id,
        action_id: actionId,
        notes: values.notes,
        ...(canChangeDirectorate &&
          values.directorate_id && { directorate_id: values.directorate_id }),
        ...(canSubmitDepartment &&
          values.department_id && { department_id: values.department_id }),
        ...(canSubmitOutput &&
          (outputText ||
            outputAttachments.length > 0 ||
            outputExistingAttachments.length > 0) && {
            output_text: outputText,
            output_attachments: outputAttachments,
            output_existing_attachments: outputExistingAttachments,
          }),
        ...(requiresFilledExcelFiles && officerFiles.length > 0 && {
          filled_excel_files: officerFiles,
        }),
      });
      if (response?.success) {
        onClose();
        return;
      }

      addToast({
        title:
          response?.error?.errors?.[0]?.detail ??
          response?.message ??
          locale.user.applications.errorMessages.required,
        color: "danger",
      });
    } catch {
      addToast({
        title: locale.user.applications.errorMessages.required,
        color: "danger",
      });
    }
  });

  const submitFormWithAction = (actionId: string) => {
    pendingActionIdRef.current = actionId;
    formRef.current?.requestSubmit();
  };

  return (
    <Modal
      isOpen={true}
      placement="center"
      scrollBehavior="inside"
      size="4xl"
      onOpenChange={onClose}
    >
      <form ref={formRef} onSubmit={onSubmitAction}>
        <ModalContent>
          {() => (
            <>
              <ModalHeader className="flex  rounded-t-xl items-center gap-2 h-[10vh] bg-primary text-xl text-white">
                {applixationViewDetails}
              </ModalHeader>
              {isPending ? (
                <ModalBody>
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </ModalBody>
              ) : (
                <ModalBody className="px-3">
                  <ViewHeader
                    icon={icon}
                    contentDetail={contentDetail}
                    content_type_display={
                      mainDetails?.content_type_display ?? ""
                    }
                  />
                  <TypeDetailsCard
                    details={mainDetails as ReviewPoolDetail}
                    actions={isReadOnlyInstanceList ? [] : actions}
                    formControl={control}
                  />
                  <Logs
                    content_type_display={
                      mainDetails?.content_type_display ?? ""
                    }
                    object_id={mainDetails?.object_id ?? ""}
                  />
                  {isAssigned && !isReadOnlyInstanceList && (
                    <CustomTextarea
                      label={notes}
                      control={control}
                      name="notes"
                    />
                  )}
                </ModalBody>
              )}
              {!isReadOnlyInstanceList ? (
                <ActionFooter
                  instanceId={id}
                  isPending={isPending}
                  isAssigned={isAssigned}
                  actions={actions}
                  onClaim={handleClaim}
                  onUnclaim={handleUnClaim}
                  onActionSuccess={onClose}
                  isClaimPending={isClaimPending}
                  isUnclaimPending={isClaimPending}
                  getFormValues={getValues}
                  submitForm={submitFormWithAction}
                />
              ) : (
                <ModalFooter>
                  <Button color="primary" variant="solid" onPress={onClose}>
                    {locale.common.global.buttons.close}
                  </Button>
                </ModalFooter>
              )}
            </>
          )}
        </ModalContent>
      </form>
    </Modal>
  );
}
