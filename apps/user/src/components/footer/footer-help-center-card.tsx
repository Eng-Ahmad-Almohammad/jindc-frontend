"use client";

import { getHelpCenterMediaFileDownloadUrl } from "@/constants";
import { Button, useDisclosure } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { HelpCenterCard } from "@workspace/types";
import { cn } from "@workspace/ui";
import { Download, Edit2, Trash2 } from "lucide-react";
import React, { Dispatch, SetStateAction } from "react";

import { HelpCenterModal } from "./help-center-modal";

type FooterHelpCenterCardProps = {
  card: HelpCenterCard;
  setSelectedCard: Dispatch<SetStateAction<HelpCenterCard | null>>;
  isDeleting: boolean;
  onOpenDeleteModal: () => void;
};

export function FooterHelpCenterCard({
  card,
  setSelectedCard,
  isDeleting,
  onOpenDeleteModal,
}: FooterHelpCenterCardProps) {
  const { locale, lang } = useI18n();
  const editDisclosure = useDisclosure();

  const { buttons } = locale.common.global;
  const { downloadMediaFile } = locale.user.footer;

  return (
    <section
      className={cn(
        "flex flex-col justify-between gap-2 border border-gray-400",
        "bg-gray-100 dark:bg-dark-gray-2 rounded-xl p-3",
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
        {card?.media_file && (
          <Button
            size="sm"
            variant="ghost"
            as="a"
            href={getHelpCenterMediaFileDownloadUrl(card.media_file)}
            target="_blank"
            rel="noopener noreferrer"
            endContent={<Download className="size-4" />}
          >
            {downloadMediaFile}
          </Button>
        )}

        <Button
          size="sm"
          color="primary"
          variant="ghost"
          onPress={editDisclosure.onOpen}
          endContent={<Edit2 className="size-4" />}
        >
          {buttons?.edit}
        </Button>

        <Button
          size="sm"
          color="danger"
          variant="ghost"
          onPress={() => {
            setSelectedCard(card);
            onOpenDeleteModal();
          }}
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
    </section>
  );
}
