"use client";

import { isAuthorized } from "@/auth";
import { KPIsListings } from "@/components";
import { useAuthStore, useKPIsStore } from "@/stores";
import { Button } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { UnauthorizedAlert } from "@workspace/ui";
import { usePathname } from "next/navigation";
import React, { useMemo } from "react";

export function SectionKpisTab({ sectionId }: { sectionId: string }) {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { appendToKpiDraft, setIsPlacementsLocked, setHref } = useKPIsStore();
  const pathname = usePathname();
  const { permissionsMatrix } = useAuthStore();

  const { addNewKPI } = locale.user.kpis;

  const { canReadKPI, canWriteKPI } = useMemo(
    () => ({
      canReadKPI: isAuthorized({
        permissions: ["kpi.kpi.read_kpi"],
        permissionsMatrix,
      }),
      canWriteKPI: isAuthorized({
        permissions: ["kpi.kpi.write_kpi"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  const handleAddNewKPI = () => {
    const hrefToNavigate = pathname?.slice(3);

    appendToKpiDraft({
      placements: [
        {
          place: "section",
          id: sectionId as string,
        },
      ],
    });
    setIsPlacementsLocked(true);
    setHref(hrefToNavigate);
    push({ href: UserRoutes.KPI_CREATE_PAGE_STEP_1 });
  };

  if (!canReadKPI && !canWriteKPI) {
    return <UnauthorizedAlert />;
  }

  return (
    <section className="flex flex-col gap-4">
      {canWriteKPI && (
        <Button
          size="sm"
          className="ms-auto"
          color="primary"
          onPress={handleAddNewKPI}
        >
          {addNewKPI.title}
        </Button>
      )}

      <KPIsListings entityId={sectionId} place="section" />
    </section>
  );
}
