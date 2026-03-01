"use client";

import { FaqModal } from "@/components";
import { useDeleteFaq } from "@/hooks";
import { Button, addToast, useDisclosure } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { localize, useI18n } from "@workspace/i18n";
import { Faq } from "@workspace/types";
import { ConfirmationModal, cn } from "@workspace/ui";
import { Edit2, Trash2 } from "lucide-react";
import React from "react";

type FooterFaqProps = {
  faq: Faq;
};

export function FooterFaq({ faq }: FooterFaqProps) {
  const { locale, lang } = useI18n();
  const queryClient = useQueryClient();
  const deleteDisclosure = useDisclosure();
  const editDisclosure = useDisclosure();

  const { mutateAsync: deleteFaq, isPending: isDeleting } = useDeleteFaq();

  const { deleteFaq: deleteFaqLabel } = locale.user.footer;
  const { buttons } = locale.common.global;

  const handleDelete = async () => {
    const response = await deleteFaq({
      id: faq?.id || "",
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      deleteDisclosure.onClose();

      setTimeout(() => {
        queryClient.invalidateQueries({
          queryKey: ["GetFaqs"],
        });
      }, 500);
    }
  };

  const localizedQuestion = localize({
    object: faq,
    lang,
    key: "question",
  });

  const localizedAnswer = localize({
    object: faq,
    lang,
    key: "answer",
  });

  return (
    <section
      className={cn(
        "flex flex-col justify-between gap-2 border border-gray-400",
        "bg-gray-100 rounded-xl p-3 dark:bg-dark-gray-2",
      )}
    >
      <div>
        <h2 className="font-semibold text-gray-700">{localizedQuestion}</h2>
        <p className="mt-1 text-sm text-gray-500">{localizedAnswer}</p>
      </div>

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

      <FaqModal
        isOpen={editDisclosure.isOpen}
        onOpenChange={editDisclosure.onOpenChange}
        onClose={editDisclosure.onClose}
        action="update"
        faq={faq}
      />

      <ConfirmationModal
        title={deleteFaqLabel?.title}
        content={localizedQuestion || ""}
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
