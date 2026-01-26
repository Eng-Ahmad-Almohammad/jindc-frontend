"use client";

import { KPIsListings } from "@/components";
import { useKPIsStore } from "@/stores";
import { Button } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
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
  const { push } = useCustomRouter();
  const { appendToKpiDraft, setIsPlacementsLocked, clearKpiDraft } =
    useKPIsStore();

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
          onPress={() => {
            clearKpiDraft();
            setIsPlacementsLocked(true);
            appendToKpiDraft({
              placements: [
                {
                  place: "gov",
                  id: govId,
                },
              ],
            });

            push({
              href: UserRoutes.KPI_CREATE_PAGE_STEP_1,
            });
          }}
        >
          {indicators?.addIndicator}
        </Button>
      </header>

      <KPIsListings entityId={govId} isDetailsKpi={isDetailsKpi} place="gov" />
    </div>
  );
}
