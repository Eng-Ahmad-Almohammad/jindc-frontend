"use client";

import { useDeletePolicy } from "@/hooks";
import { Button, addToast, useDisclosure } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { localize, useI18n } from "@workspace/i18n";
import { Policy } from "@workspace/types";
import { ConfirmationModal, cn } from "@workspace/ui";
import { Edit2, Trash2 } from "lucide-react";
import React from "react";

import { PolicyModal } from "./policy-modal";

type FooterPolicyProps = {
  policy: Policy;
};

export function FooterPolicy({ policy }: FooterPolicyProps) {
  const { locale, lang } = useI18n();
  const queryClient = useQueryClient();
  const deleteDisclosure = useDisclosure();
  const editDisclosure = useDisclosure();

  const { mutateAsync: deletePolicy, isPending: isDeleting } =
    useDeletePolicy();

  const { deletePolicy: deletePolicyLabel } = locale.user.footer;
  const { buttons } = locale.common.global;

  const handleDelete = async () => {
    const response = await deletePolicy({
      id: policy?.id || "",
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      deleteDisclosure.onClose();

      setTimeout(() => {
        queryClient.invalidateQueries({
          queryKey: ["GetPolicies"],
        });
      }, 500);
    }
  };

  return (
    <section
      className={cn(
        "flex flex-col justify-between gap-2 border border-gray-400",
        "bg-gray-100 rounded-xl p-3",
      )}
    >
      <h2>
        {localize({
          object: policy,
          lang,
          key: "title",
        })}
      </h2>

      <section className="flex gap-2 justify-end">
        <Button
          size="sm"
          color="primary"
          variant="flat"
          onPress={editDisclosure.onOpen}
          endContent={<Edit2 className="size-4" />}
        >
          {buttons?.edit}
        </Button>

        <Button
          size="sm"
          color="danger"
          variant="flat"
          onPress={deleteDisclosure.onOpen}
          isLoading={isDeleting}
          isDisabled={isDeleting}
          endContent={<Trash2 className="size-4" />}
        >
          {buttons?.delete}
        </Button>
      </section>

      <PolicyModal
        isOpen={editDisclosure.isOpen}
        onOpenChange={editDisclosure.onOpenChange}
        onClose={editDisclosure.onClose}
        action="update"
        policy={policy}
      />

      <ConfirmationModal
        title={deletePolicyLabel?.title}
        content={policy?.description_ar || policy?.description_en || ""}
        isOpen={deleteDisclosure.isOpen}
        onOpenChange={deleteDisclosure.onOpenChange}
        confirmBtn={{
          onPress: handleDelete,
          isLoading: isDeleting,
        }}
        declineBtn={{
          onPress: deleteDisclosure.onClose,
          isDisabled: isDeleting,
          disabled: isDeleting,
        }}
      />
    </section>
  );
}
