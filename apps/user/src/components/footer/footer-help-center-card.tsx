"use client";

import { useDeleteHelpCenter } from "@/hooks";
import { Button, addToast, useDisclosure } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { localize, useI18n } from "@workspace/i18n";
import { HelpCenterCard } from "@workspace/types";
import { ConfirmationModal, cn } from "@workspace/ui";
import { Edit2, Trash2 } from "lucide-react";
import React from "react";

import { HelpCenterModal } from "./help-center-modal";

type FooterHelpCenterCardProps = {
  card: HelpCenterCard;
};

export function FooterHelpCenterCard({ card }: FooterHelpCenterCardProps) {
  const { locale, lang } = useI18n();
  const queryClient = useQueryClient();
  const deleteDisclosure = useDisclosure();
  const editDisclosure = useDisclosure();

  const { mutateAsync: deleteHelpCenter, isPending: isDeleting } =
    useDeleteHelpCenter();

  const { deleteHelpCenter: deleteHelpCenterLabel } = locale.user.footer;
  const { buttons } = locale.common.global;

  const handleDelete = async () => {
    const response = await deleteHelpCenter({
      id: card?.id || "",
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      deleteDisclosure.onClose();

      setTimeout(() => {
        queryClient.invalidateQueries({
          queryKey: ["GetHelpCenter"],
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
          object: card,
          lang,
          key: "name",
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

      <HelpCenterModal
        isOpen={editDisclosure.isOpen}
        onOpenChange={editDisclosure.onOpenChange}
        onClose={editDisclosure.onClose}
        action="update"
        card={card}
      />

      <ConfirmationModal
        title={deleteHelpCenterLabel?.title}
        content={card?.description_ar || card?.description_en || ""}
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
