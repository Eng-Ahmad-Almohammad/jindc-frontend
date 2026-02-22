"use client";

import { useApplicationsAction } from "@/hooks";
import { Button, ModalFooter, Skeleton } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import type { ReviewPoolAvailableAction } from "@workspace/types";
import { Bookmark, ClipboardCheck } from "lucide-react";
import React from "react";

export function ActionFooter({
  instanceId,
  isPending,
  isAssigned,
  actions,
  onClaim,
  onUnclaim,
  onActionSuccess,
  isClaimPending,
  isUnclaimPending,
  getFormValues,
  submitForm,
}: {
  instanceId: string;
  isPending: boolean;
  isAssigned: boolean;
  actions: ReviewPoolAvailableAction[];
  onClaim: () => void;
  onUnclaim: () => void;
  onActionSuccess?: () => void;
  isClaimPending: boolean;
  isUnclaimPending: boolean;
  getFormValues?: () => { notes?: string };
  submitForm?: (actionId: string) => void;
}) {
  const { locale, lang } = useI18n();
  const { applicationActions, pickApplication, unpickApplication } =
    locale.user.applications;
  const { mutateAsync: takeAction, isPending: isActionPending } =
    useApplicationsAction();

  const handleAction = async (actionId: string) => {
    try {
      const notes = getFormValues?.().notes;
      await takeAction({
        instanceId,
        action_id: actionId,
        ...(notes !== undefined && notes !== "" && { notes }),
      });
      onActionSuccess?.();
    } catch {
      // Error handled by API / toast
    }
  };

  return (
    <ModalFooter className="flex flex-col border-1 m-2 border-default-200 rounded-xl gap-2">
      {isPending ? (
        <>
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </>
      ) : (
        <>
          <h1 className="text-xl py-3 flex items-center gap-2">
            <ClipboardCheck className="size-6" fill="white" />{" "}
            {applicationActions}
          </h1>

          {!isAssigned && (
            <Button
              isLoading={isClaimPending}
              isDisabled={isAssigned}
              color="primary"
              variant="solid"
              onPress={onClaim}
            >
              <Bookmark className="size-4" fill="white" /> {pickApplication}
            </Button>
          )}
          {isAssigned && (
            <>
              {actions?.map((action) => (
                <Button
                  key={action.id}
                  color="primary"
                  variant="solid"
                  isLoading={isActionPending}
                  onPress={
                    submitForm
                      ? () => submitForm(action.id)
                      : () => handleAction(action.id)
                  }
                >
                  {localize({
                    key: "action_name",
                    lang,
                    object: action,
                  })}
                </Button>
              ))}
              <Button
                isLoading={isUnclaimPending}
                isDisabled={!isAssigned}
                color="primary"
                variant="solid"
                onPress={onUnclaim}
              >
                <Bookmark className="size-4" fill="white" /> {unpickApplication}
              </Button>
            </>
          )}
        </>
      )}
    </ModalFooter>
  );
}
