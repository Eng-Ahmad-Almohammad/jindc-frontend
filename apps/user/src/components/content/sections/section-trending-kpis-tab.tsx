"use client";

import { isAuthorized } from "@/auth";
import { TrendingKPIsListings } from "@/components";
import { useAuthStore, useTrendingKPIsStore } from "@/stores";
import { Button } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { UnauthorizedAlert } from "@workspace/ui";
import { usePathname } from "next/navigation";
import React, { useMemo } from "react";

export function SectionTrendingKpisTab({ sectionId }: { sectionId: string }) {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { permissionsMatrix } = useAuthStore();
  const pathname = usePathname();

  const { appendToTrendingKpiDraft, setIsPlacementsLocked, setHref } =
    useTrendingKPIsStore();

  const { addNewKPI } = locale.user.kpis;

  const { canReadTrendingKPI, canWriteTrendingKPI } = useMemo(
    () => ({
      canReadTrendingKPI: isAuthorized({
        permissions: ["kpi.kpiwithtrends.read_kpiwithtrends"],
        permissionsMatrix,
      }),
      canWriteTrendingKPI: isAuthorized({
        permissions: ["kpi.kpiwithtrends.write_kpiwithtrends"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  const handleAddNewKPI = () => {
    const hrefToNavigate = pathname?.slice(3);

    appendToTrendingKpiDraft({
      placements: [
        {
          id: sectionId,
        },
      ],
    });
    setIsPlacementsLocked(true);
    setHref(hrefToNavigate);
    push({ href: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_1 });
  };

  if (!canReadTrendingKPI && !canWriteTrendingKPI) {
    return <UnauthorizedAlert />;
  }

  return (
    <section className="flex flex-col gap-4">
      {canWriteTrendingKPI && (
        <Button
          size="sm"
          color="primary"
          className="ms-auto"
          onPress={handleAddNewKPI}
        >
          {addNewKPI.title}
        </Button>
      )}

      <TrendingKPIsListings topic_id={sectionId} place="section" />
    </section>
  );
}
