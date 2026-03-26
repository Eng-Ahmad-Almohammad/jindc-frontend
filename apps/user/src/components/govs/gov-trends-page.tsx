"use client";

import { isAuthorized } from "@/auth";
import { TrendingKPIsListings, useGovernorateContext } from "@/components";
import { useAuthStore, useTrendingKPIsStore } from "@/stores";
import { Button } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { UnauthorizedAlert } from "@workspace/ui";
import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";
import React, { useMemo } from "react";

export function GovTrendsPage() {
  const { locale, lang } = useI18n();
  const { push } = useCustomRouter();
  const pathname = usePathname();
  const governorate = useGovernorateContext();
  const { permissionsMatrix } = useAuthStore();

  const { appendToTrendingKpiDraft, clearTrendingKpiDraft, setHref } =
    useTrendingKPIsStore();

  const { details } = locale.user.govs;

  const { canWriteTrendingKpi, canReadKpiWithTrends } = useMemo(
    () => ({
      canWriteTrendingKpi: isAuthorized({
        permissions: ["kpi.kpiwithtrends.write_kpiwithtrends"],
        permissionsMatrix,
      }),
      canReadKpiWithTrends: isAuthorized({
        permissions: ["kpi.kpiwithtrends.read_kpiwithtrends"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  if (!canReadKpiWithTrends) {
    return <UnauthorizedAlert />;
  }

  const handleAddTrendingKpi = () => {
    const hrefToNavigate = pathname?.slice(3);

    clearTrendingKpiDraft();
    setHref(hrefToNavigate);
    appendToTrendingKpiDraft({
      place: "gov",
      placements: [
        {
          id: governorate?.id,
          gov_code: governorate?.code,
          name:
            localize({ key: "name", lang, object: governorate }) ?? undefined,
        },
      ],
    });

    push({ href: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_1 });
  };

  return (
    <div className="flex flex-col gap-4">
      <header className="flex items-center justify-between">
        <h2 className="text-xl font-bold">{details?.trendCharts?.title}</h2>

        {canWriteTrendingKpi && (
          <Button
            color="primary"
            size="sm"
            startContent={<Plus className="size-4" />}
            onPress={handleAddTrendingKpi}
          >
            {details?.trendCharts?.addTrendingKpi}
          </Button>
        )}
      </header>

      <TrendingKPIsListings place="gov" place_id={governorate?.id} />
    </div>
  );
}
