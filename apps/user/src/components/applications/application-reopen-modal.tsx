"use client";

import { isAuthorized } from "@/auth";
import { ReopenTargetStepCard } from "@/components/applications/reopen-target-step-card";
import {
  useGetWorkflowReopenTargets,
  useReopenWorkflowInstance,
} from "@/hooks";
import { useAuthStore } from "@/stores";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Skeleton,
  Textarea,
  addToast,
} from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import type { ReviewPoolItem } from "@workspace/types";
import { PaginationComponent } from "@workspace/ui";
import React, { useEffect, useMemo, useState } from "react";

export function ApplicationReopenModal({
  item,
  onClose,
}: {
  item: ReviewPoolItem;
  onClose: () => void;
}) {
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const { reopenModal } = locale.user.applications;

  const canReadWorkflowInstance = useMemo(
    () =>
      isAuthorized({
        permissions: ["workflow.workflowinstance.read_workflowinstance"],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  const canReopenWorkflowInstance = useMemo(
    () =>
      isAuthorized({
        permissions: [
          "workflow.workflowinstance.reopen_workflowinstance",
        ],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );
  const pageSize = paginationLimit.workflowReopenTargets;
  const [page, setPage] = useState(1);
  const [selectedStepId, setSelectedStepId] = useState<string | null>(null);
  const [notes, setNotes] = useState("");

  const offset = (page - 1) * pageSize;

  useEffect(() => {
    setPage(1);
    setSelectedStepId(null);
    setNotes("");
  }, [item.id]);

  useEffect(() => {
    setSelectedStepId(null);
  }, [page]);

  const { data, isPending, isRefetching } = useGetWorkflowReopenTargets({
    instanceId: item.id,
    limit: pageSize,
    offset,
    enabled: Boolean(item.id) && canReadWorkflowInstance,
  });

  const { mutateAsync: reopenInstance, isPending: isSubmitting } =
    useReopenWorkflowInstance();

  const results = data?.data ?? [];
  const count = data?.count ?? data?.data?.length ?? 0;
  const showSkeleton = isPending || isRefetching;
  const isEmpty = !showSkeleton && results.length === 0;

  const handleSubmit = async () => {
    if (!canReopenWorkflowInstance) {
      addToast({
        title: reopenModal.errorToast,
        color: "danger",
      });
      return;
    }

    if (!selectedStepId) {
      addToast({
        title: reopenModal.selectStepError,
        color: "danger",
      });
      return;
    }
    try {
      const response = await reopenInstance({
        instanceId: item.id,
        target_step_execution_id: selectedStepId,
        notes: notes.trim() || undefined,
      });
      if (response?.success) {
        addToast({
          title: reopenModal.successToast,
          color: "success",
        });
        onClose();
        return;
      }
      addToast({
        title:
          response?.error?.errors?.[0]?.detail ??
          response?.message ??
          reopenModal.errorToast,
        color: "danger",
      });
    } catch {
      addToast({
        title: reopenModal.errorToast,
        color: "danger",
      });
    }
  };

  return (
    <Modal
      isOpen
      placement="center"
      scrollBehavior="inside"
      size="3xl"
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <ModalContent>
        {() => (
          <>
            <ModalHeader className="flex flex-col gap-1 border-b border-default-100">
              <span className="text-lg font-semibold">{reopenModal.title}</span>
              <span className="text-sm font-normal text-default-500">
                {reopenModal.subtitle}
              </span>
            </ModalHeader>
            <ModalBody className="gap-4 py-4">
              <p className="text-sm text-default-600">
                {reopenModal.selectStep}
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {showSkeleton &&
                  Array.from({ length: 6 }).map((_, i) => (
                    <Skeleton key={i} className="min-h-24 rounded-xl" />
                  ))}
                {!showSkeleton &&
                  !isEmpty &&
                  results.map((step) => (
                    <ReopenTargetStepCard
                      key={step.id}
                      step={step}
                      isSelected={selectedStepId === step.id}
                      onSelect={() => setSelectedStepId(step.id)}
                    />
                  ))}
              </div>

              {!showSkeleton && isEmpty && (
                <p className="py-6 text-center text-sm text-default-500">
                  {reopenModal.emptyTargets}
                </p>
              )}

              <PaginationComponent
                totalRecords={count}
                page={page}
                pageSize={pageSize}
                setPage={setPage}
              />

              <Textarea
                label={reopenModal.notesOptional}
                placeholder={reopenModal.notesPlaceholder}
                minRows={3}
                value={notes}
                onValueChange={setNotes}
                variant="bordered"
              />
            </ModalBody>
            <ModalFooter className="border-t border-default-100">
              <Button variant="light" onPress={onClose}>
                {locale.common.global.buttons.cancel}
              </Button>
              <Button
                color="primary"
                isDisabled={
                  !canReopenWorkflowInstance ||
                  !selectedStepId ||
                  isSubmitting
                }
                isLoading={isSubmitting}
                onPress={() => void handleSubmit()}
              >
                {reopenModal.submit}
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
