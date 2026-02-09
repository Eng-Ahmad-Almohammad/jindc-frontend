"use client";

import { useKPIsStore } from "@/stores";
import { Button } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { Plus } from "lucide-react";
import { useParams, usePathname } from "next/navigation";
import React from "react";

export function TopicKpisHero() {
  const { locale } = useI18n();
  const { topicId } = useParams();
  const { push } = useCustomRouter();
  const { setHref, appendToKpiDraft, setIsPlacementsLocked } = useKPIsStore();
  const pathname = usePathname();

  const { addNewKPI } = locale.user.kpis;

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
    <div className="flex flex-wrap items-center justify-end gap-2 p-5 pb-0">
      <Button
        size="sm"
        startContent={<Plus />}
        color="primary"
        onPress={handleAddNewKPI}
      >
        {addNewKPI?.title}
      </Button>
    </div>
  );
}
