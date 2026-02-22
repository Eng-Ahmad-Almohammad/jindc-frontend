"use client";

import { isAuthorized } from "@/auth";
import { KPIsListings } from "@/components";
import { useAuthStore, useKPIsStore } from "@/stores";
import { Button } from "@heroui/react";
import { useFilters } from "@js-empire/emperor-ui";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { WorkflowFilterStatus } from "@workspace/types";
import { UnauthorizedAlert } from "@workspace/ui";
import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";
import React, { useMemo } from "react";

export function KingdomKpisTab() {
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const { push } = useCustomRouter();
  const pathname = usePathname();
  const { setHref, appendToKpiDraft, setIsPlacementsLocked, clearKpiDraft } =
    useKPIsStore();

  const { filters } = useFilters<{ workflow_status?: WorkflowFilterStatus }>();

  const { addNewKPI } = locale.user.kpis;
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

  const handleAddNewKPI = () => {
    clearKpiDraft();

    const hrefToNavigate = pathname?.slice(3);

    appendToKpiDraft({
      placements: [
        {
          place: "main",
          name_ar: addNewKPI?.kingdomPage,
          name_en: addNewKPI?.kingdomPage,
        },
      ],
    });
    setIsPlacementsLocked(true);
    setHref(hrefToNavigate);
    push({ href: UserRoutes.KPI_CREATE_PAGE_STEP_1 });
  };

  if (!canReadKpi) {
    return <UnauthorizedAlert />;
  }

  return (
    <section className="flex flex-col gap-4 w-full">
      {canWriteKpi && (
        <Button
          size="sm"
          className="ms-auto"
          startContent={<Plus />}
          color="primary"
          onPress={handleAddNewKPI}
        >
          {addNewKPI?.title}
        </Button>
      )}

      <KPIsListings place="main" workflow_status={filters?.workflow_status} />
    </section>
  );
}
