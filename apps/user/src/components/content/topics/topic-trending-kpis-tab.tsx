"use client";

import { isAuthorized } from "@/auth";
import { TrendingKPIsListings } from "@/components";
import { useAuthStore, useTrendingKPIsStore } from "@/stores";
import { Button } from "@heroui/react";
import { Filter, useFilters } from "@js-empire/emperor-ui";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Topic, WorkflowFilterStatus } from "@workspace/types";
import { FeatureBlockedMessage, UnauthorizedAlert } from "@workspace/ui";
import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";
import React, { useMemo } from "react";

export function TopicTrendingKpisTab({ topic }: { topic?: Topic | null }) {
  const { locale, lang } = useI18n();
  const { push } = useCustomRouter();
  const { permissionsMatrix } = useAuthStore();
  const {
    setHref,
    appendToTrendingKpiDraft,
    setIsPlacementsLocked,
    clearTrendingKpiDraft,
  } = useTrendingKPIsStore();

  const pathname = usePathname();
  const { filters } = useFilters<{ workflow_status?: WorkflowFilterStatus }>();
  const { addNewKPI } = locale.user.kpis;
  const { disabledReasons } = locale.user.topics;
  const { workflowStatus } = locale.common.global;
  const isTopicUnpublished = topic?.status !== "completed";

  const workflowStatusOptions = [
    { key: "published", label: workflowStatus.published },
    { key: "draft", label: workflowStatus.draft },
    { key: "submitted", label: workflowStatus.submitted },
    { key: "under_review", label: workflowStatus.underReview },
    { key: "rejected", label: workflowStatus.rejected },
  ];

  const { canReadTrendingKPI, canWriteTrendingKPI } = useMemo(
    () => ({
      canReadTrendingKPI: isAuthorized({
        permissions: [
          "kpi.kpiwithtrends.read_kpiwithtrends",
          "content.contentnode.read_contentnode",
        ],
        permissionsMatrix,
        operation: "and",
      }),
      canWriteTrendingKPI: isAuthorized({
        permissions: ["kpi.kpiwithtrends.write_kpiwithtrends"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  const handleAddNewKPI = () => {
    clearTrendingKpiDraft();

    const hrefToNavigate = pathname?.slice(3);

    appendToTrendingKpiDraft({
      place: "main",
      placements: [
        {
          id: topic?.id || "",
          name: localize({ key: "name", lang, object: topic }) || "",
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
    <section className="flex flex-col gap-4 w-full">
      {isTopicUnpublished && (
        <FeatureBlockedMessage
          feature={disabledReasons.cannotCreateTrendingKpiUnpublishedTopic}
          onlyProvidedMessage
        />
      )}

      <div className="flex items-end gap-2 justify-end">
        <Filter
          paramKey="workflow_status"
          type="select"
          options={workflowStatusOptions}
          className="w-fit"
          selectProps={{
            size: "sm",
            label: workflowStatus.label,
            placeholder: workflowStatus.label,
            defaultSelectedKeys: filters?.workflow_status
              ? [filters?.workflow_status]
              : undefined,
          }}
        />

        {!isTopicUnpublished && canWriteTrendingKPI && (
          <Button
            size="sm"
            startContent={<Plus />}
            color="primary"
            onPress={handleAddNewKPI}
          >
            {addNewKPI?.addTrendingKPI}
          </Button>
        )}
      </div>

      <TrendingKPIsListings
        topic_id={topic?.id || ""}
        place="main"
        workflow_status={filters?.workflow_status}
      />
    </section>
  );
}
