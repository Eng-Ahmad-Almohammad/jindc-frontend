"use client";

import { AddGovIndicatorModal, KPIsListings } from "@/components";
import { Button, useDisclosure } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Plus } from "lucide-react";
import React from "react";

export function GovKpisPage({
  govId,
  isDetailsKpi = false,
}: {
  govId: string;
  isDetailsKpi?: boolean;
}) {
  const { locale } = useI18n();
  const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();

  const { indicators } = locale.user.govs;

  return (
    <div className="flex flex-col gap-4">
      <header className="flex items-center justify-between">
        <h2 className="text-xl font-bold">
          {isDetailsKpi ? indicators?.detailsTitle : indicators?.title}
        </h2>

        <Button
          color="primary"
          size="sm"
          startContent={<Plus className="size-4" />}
          onPress={onOpen}
        >
          {indicators?.addIndicator}
        </Button>
      </header>

      <KPIsListings govId={govId} isDetailsKpi={isDetailsKpi} />

      <AddGovIndicatorModal
        govId={govId}
        isDetailsKpi={isDetailsKpi}
        isOpen={isOpen}
        onClose={onClose}
        onOpenChange={onOpenChange}
      />
    </div>
  );
}
