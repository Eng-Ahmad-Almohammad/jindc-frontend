"use client";

import { isAuthorized } from "@/auth";
import { FooterHelpCenterCard, HelpCenterModal } from "@/components";
import { useDeleteHelpCenter } from "@/hooks";
import { useGetHelpCenter } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Button, Spinner, addToast } from "@heroui/react";
import { useDisclosure } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { localize, useI18n } from "@workspace/i18n";
import { HelpCenterCard } from "@workspace/types";
import { ConfirmationModal, UnauthorizedAlert } from "@workspace/ui";
import { Plus } from "lucide-react";
import React, { useMemo, useState } from "react";

export function FooterHelpCenter() {
  const { locale, lang } = useI18n();
  const addModalDisclosure = useDisclosure();
  const queryClient = useQueryClient();
  const deleteDisclosure = useDisclosure();
  const { permissionsMatrix } = useAuthStore();
  const [selectedCard, setSelectedCard] = useState<HelpCenterCard | null>(null);

  const { mutateAsync: deleteHelpCenter, isPending: isDeleting } =
    useDeleteHelpCenter();

  const { data: helpCenterResponse, isPending } = useGetHelpCenter();

  const { addHelpCenter, emptyHelpCenter } = locale.user.footer;
  const { deleteHelpCenter: deleteHelpCenterLabel } = locale.user.footer;

  const cards = helpCenterResponse?.data || [];
  const isEmpty = !isPending && cards.length === 0;

  const canWriteHelpCenter = useMemo(
    () =>
      isAuthorized({
        permissions: ["cms.helpcenter.write_helpcenter"],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  const handleDelete = async () => {
    const response = await deleteHelpCenter({
      id: selectedCard?.id || "",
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

  if (isPending)
    return <Spinner color="primary" size="lg" className="mx-auto my-20" />;

  if (!canWriteHelpCenter) {
    return <UnauthorizedAlert />;
  }

  return (
    <section className="flex flex-col gap-7 px-5">
      <Button
        size="sm"
        color="primary"
        className="ms-auto"
        startContent={<Plus className="size-4" />}
        onPress={addModalDisclosure.onOpen}
      >
        {addHelpCenter}
      </Button>

      {isEmpty && (
        <p className="my-10 text-center text-gray-500">{emptyHelpCenter}</p>
      )}

      {!isEmpty &&
        cards?.map((card) => (
          <FooterHelpCenterCard
            key={card.id}
            card={card}
            setSelectedCard={setSelectedCard}
            isDeleting={isDeleting}
            onOpenDeleteModal={() => {
              setSelectedCard(card);
              deleteDisclosure.onOpen();
            }}
          />
        ))}

      <ConfirmationModal
        title={deleteHelpCenterLabel?.title}
        content={
          localize({
            object: selectedCard,
            lang,
            key: "name",
          }) || ""
        }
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

      <HelpCenterModal
        isOpen={addModalDisclosure.isOpen}
        onOpenChange={addModalDisclosure.onOpenChange}
        onClose={addModalDisclosure.onClose}
        action="create"
      />
    </section>
  );
}
