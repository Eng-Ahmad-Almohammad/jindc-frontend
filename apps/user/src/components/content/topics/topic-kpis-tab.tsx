"use client";

import { KPIsListings } from "@/components";
import { useKPIsStore } from "@/stores";
import { Button } from "@heroui/react";
import { Filter, useFilters } from "@js-empire/emperor-ui";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { WorkflowStatus } from "@workspace/types";
import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";
import React from "react";

export function TopicKpisTab({ topicId }: { topicId: string }) {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { setHref, appendToKpiDraft, setIsPlacementsLocked } = useKPIsStore();
  const pathname = usePathname();

  const { filters } = useFilters<{ workflow_status?: WorkflowStatus }>();

  const { addNewKPI } = locale.user.kpis;
  const { workflowStatus } = locale.common.global;

  const workflowStatusOptions = [
    { key: "published", label: workflowStatus.published },
    { key: "draft", label: workflowStatus.draft },
    { key: "submitted", label: workflowStatus.submitted },
    { key: "under_review", label: workflowStatus.underReview },
    { key: "rejected", label: workflowStatus.rejected },
  ];

  const handleAddNewKPI = () => {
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

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-end gap-2 justify-end">
        <Filter
          paramKey="workflow_status"
          type="select"
          options={workflowStatusOptions}
          className="w-fit"
          searchProps={{
            label: workflowStatus.label,
            defaultValue: filters?.workflow_status as WorkflowStatus,
          }}
        />

        <Button
          size="sm"
          startContent={<Plus />}
          color="primary"
          onPress={handleAddNewKPI}
        >
          {addNewKPI?.title}
        </Button>
      </div>

      <KPIsListings
        entityId={topicId}
        place="topic"
        workflow_status={filters?.workflow_status}
      />
    </section>
  );
}
