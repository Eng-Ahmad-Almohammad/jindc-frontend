"use client";

import { isAuthorized } from "@/auth";
import { KPIsListings } from "@/components";
import { useTopicContext } from "@/components";
import { useAuthStore, useKPIsStore } from "@/stores";
import { Button } from "@heroui/react";
import { Filter, useFilters } from "@js-empire/emperor-ui";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { WorkflowFilterStatus } from "@workspace/types";
import { FeatureBlockedMessage, UnauthorizedAlert } from "@workspace/ui";
import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";
import React, { useMemo } from "react";

export function TopicKpisTab({ topicId }: { topicId: string }) {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { setHref, appendToKpiDraft, setIsPlacementsLocked, clearKpiDraft } =
    useKPIsStore();
  const pathname = usePathname();
  const { permissionsMatrix } = useAuthStore();

  const { filters } = useFilters<{ workflow_status?: WorkflowFilterStatus }>();

  const topic = useTopicContext();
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

  const { canReadKPI, canWriteKPI } = useMemo(
    () => ({
      canReadKPI: isAuthorized({
        permissions: [
          "kpi.kpi.read_kpi",
          "content.contentnode.read_contentnode",
        ],
        permissionsMatrix,
        operation: "and",
      }),
      canWriteKPI: isAuthorized({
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
          place: "topic",
          id: topicId as string,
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
    <section className="flex flex-col gap-4 w-full">
      {isTopicUnpublished && (
        <FeatureBlockedMessage
          feature={disabledReasons.cannotCreateKpiUnpublishedTopic}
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

        {!isTopicUnpublished && canWriteKPI && (
          <Button
            size="sm"
            startContent={<Plus />}
            color="primary"
            onPress={handleAddNewKPI}
          >
            {addNewKPI?.title}
          </Button>
        )}
      </div>

      <KPIsListings
        entityId={topicId}
        place="topic"
        workflow_status={filters?.workflow_status}
      />
    </section>
  );
}
