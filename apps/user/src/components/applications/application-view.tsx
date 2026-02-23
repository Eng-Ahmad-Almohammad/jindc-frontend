"use client";
import { ActionFooter, Logs, TypeDetailsCard, ViewHeader } from "@/components";
import type { PoolDetailsVariant } from "@/hooks";
import {
  useApplicationsAction,
  useClaimApplication,
  useGetPoolDetails,
} from "@/hooks";
import { applicationNotesSchema } from "@/schemas";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  Skeleton,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useI18n } from "@workspace/i18n";
import type { ReviewPoolDetail } from "@workspace/types";
import { CustomTextarea } from "@workspace/ui";
import React, { useRef, useState } from "react";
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
  const { data: poolDetails, isPending } = useGetPoolDetails({
    id,
    variant: detailsVariant,
  });
  console.log("poolDetails", poolDetails);
  const { mutateAsync: claimOrUnclaim, isPending: isClaimPending } =
    useClaimApplication();
  const { mutateAsync: takeAction } = useApplicationsAction();
  const mainDetails = poolDetails?.data ?? null;
  const contentDetail = poolDetails?.data?.content_object_detail ?? null;
  const isAssigned = poolDetails?.data?.assignment_status === "assigned";
  const actions = poolDetails?.data?.available_actions ?? [];
  const formRef = useRef<HTMLFormElement>(null);
  const pendingActionIdRef = useRef<string | null>(null);
  const { control, handleSubmit, getValues } = useForm<
    z.infer<ReturnType<typeof applicationNotesSchema>>
  >({
    resolver: zodResolver(applicationNotesSchema({ locale })),
    defaultValues: {
      notes: "",
    },
  });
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
      await takeAction({
        instanceId: id,
        action_id: actionId,
        notes: values.notes,
      });
      onClose();
    } catch {
      // Error handled by API / toast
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
                  <TypeDetailsCard details={mainDetails as ReviewPoolDetail} />
                  <Logs
                    content_type_display={
                      mainDetails?.content_type_display ?? ""
                    }
                    object_id={mainDetails?.object_id ?? ""}
                  />
                  {isAssigned && (
                    <CustomTextarea
                      label={notes}
                      control={control}
                      name="notes"
                    />
                  )}
                </ModalBody>
              )}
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
            </>
          )}
        </ModalContent>
      </form>
    </Modal>
  );
}
