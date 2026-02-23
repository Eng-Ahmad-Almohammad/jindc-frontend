"use client";

import { isAuthorized } from "@/auth";
import { KPIsListings, useGovernorateContext } from "@/components";
import { useAuthStore, useKPIsStore } from "@/stores";
import { Button } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { UnauthorizedAlert } from "@workspace/ui";
import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";
import React, { useMemo } from "react";

export function GovKpisPage({
  isDetailsKpi = false,
}: {
  isDetailsKpi?: boolean;
}) {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const {
    appendToKpiDraft,
    setIsPlacementsLocked,
    clearKpiDraft,
    setHref,
    setIsKingdomDetailedKpi,
  } = useKPIsStore();
  const pathname = usePathname();
  const { indicators } = locale.user.govs;
  const governorate = useGovernorateContext();
  const { permissionsMatrix } = useAuthStore();

  const { canReadKpi, canWriteKpi } = useMemo(
    () => ({
      canReadKpi: isAuthorized({
        permissions: ["kpi.kpi.read_kpi"],
        permissionsMatrix,
      }),
      canWriteKpi: isAuthorized({
        permissions: ["kpi.kpi.write_kpi"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  if (!canReadKpi) {
    return <UnauthorizedAlert />;
  }

  return (
    <div className="flex flex-col gap-4">
      <header className="flex items-center justify-between">
        <h2 className="text-xl font-bold">
          {isDetailsKpi ? indicators?.detailsTitle : indicators?.title}
        </h2>

        {canWriteKpi && (
          <Button
            color="primary"
            size="sm"
            startContent={<Plus className="size-4" />}
            onPress={() => {
              clearKpiDraft();

              const hrefToNavigate = pathname?.slice(3);
              setIsPlacementsLocked(true);
              setHref(hrefToNavigate);

              if (isDetailsKpi) setIsKingdomDetailedKpi(true);

              appendToKpiDraft({
                placements: [
                  {
                    place: "gov",
                    id: governorate?.id,
                    name_ar: governorate?.name_ar,
                    name_en: governorate?.name_en,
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
        )}
      </header>

      <KPIsListings
        entityId={governorate?.id}
        isDetailsKpi={isDetailsKpi}
        place="gov"
      />
    </div>
  );
}
