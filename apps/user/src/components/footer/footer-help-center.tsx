"use client";

import { FooterHelpCenterCard, HelpCenterModal } from "@/components";
import { useGetHelpCenter } from "@/hooks";
import { Button, Spinner } from "@heroui/react";
import { useDisclosure } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Plus } from "lucide-react";
import React from "react";

export function FooterHelpCenter() {
  const { locale } = useI18n();
  const addModalDisclosure = useDisclosure();

  const { data: helpCenterResponse, isPending } = useGetHelpCenter();

  const { addHelpCenter, emptyHelpCenter } = locale.user.footer;

  const cards = helpCenterResponse?.data || [];
  const isEmpty = !isPending && cards.length === 0;

  if (isPending)
    return <Spinner color="primary" size="lg" className="mx-auto my-20" />;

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
        cards.map((card) => (
          <FooterHelpCenterCard key={card.id} card={card} />
        ))}

      <HelpCenterModal
        isOpen={addModalDisclosure.isOpen}
        onOpenChange={addModalDisclosure.onOpenChange}
        onClose={addModalDisclosure.onClose}
        action="create"
      />
    </section>
  );
}
