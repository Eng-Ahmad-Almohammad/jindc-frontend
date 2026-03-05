"use client";

import { isAuthorized } from "@/auth";
import { TrendingKPIsListings, useTopicContext } from "@/components";
import { useSectionContext } from "@/components";
import { useAuthStore, useTrendingKPIsStore } from "@/stores";
import { Button } from "@heroui/react";
import { useFilters } from "@js-empire/emperor-ui";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { WorkflowFilterStatus } from "@workspace/types";
import { FeatureBlockedMessage, UnauthorizedAlert } from "@workspace/ui";
import { usePathname } from "next/navigation";
import React, { useMemo } from "react";

export function SectionTrendingKpisTab({ sectionId }: { sectionId: string }) {
  const { locale, lang } = useI18n();
  const { push } = useCustomRouter();
  const { permissionsMatrix } = useAuthStore();
  const pathname = usePathname();
  const { filters } = useFilters<{ workflow_status?: WorkflowFilterStatus }>();

  const { appendToTrendingKpiDraft, setHref } = useTrendingKPIsStore();

  const section = useSectionContext();
  const { addNewKPI } = locale.user.kpis;
  const { disabledReasons } = locale.user.topics;
  const isSectionUnpublished =
    !section?.status || section?.status !== "completed";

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

  const topic = useTopicContext();

  const handleAddNewKPI = () => {
    const hrefToNavigate = pathname?.slice(3);

    appendToTrendingKpiDraft({
      place: "topic",
      section_placements: [
        {
          id: sectionId,
          name: localize({ key: "name", lang, object: section }) || "",
          place: "section",
        },
      ],
      placements: [
        {
          id: topic?.id || "",
          name: localize({ key: "name", lang, object: topic }) || "",
        },
      ],
    });
    setHref(hrefToNavigate);
    push({ href: UserRoutes.TRENDING_KPI_CREATE_PAGE_STEP_1 });
  };

  if (!canReadTrendingKPI && !canWriteTrendingKPI) {
    return <UnauthorizedAlert />;
  }

  return (
    <section className="flex flex-col gap-4">
      {!isSectionUnpublished && canWriteTrendingKPI && (
        <Button
          size="sm"
          color="primary"
          className="ms-auto"
          onPress={handleAddNewKPI}
        >
          {addNewKPI.title}
        </Button>
      )}

      {isSectionUnpublished && (
        <FeatureBlockedMessage
          feature={disabledReasons.cannotCreateTrendingKpiUnpublishedSection}
          onlyProvidedMessage
        />
      )}

      <TrendingKPIsListings
        topic_id={sectionId}
        place_id={topic?.id || ""}
        place="topic"
        workflow_status={filters?.workflow_status}
      />
    </section>
  );
}
