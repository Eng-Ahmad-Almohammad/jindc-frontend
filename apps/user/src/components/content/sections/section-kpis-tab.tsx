"use client";

import { KPIsListings } from "@/components";
import { useKPIsStore } from "@/stores";
import { Button } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { usePathname } from "next/navigation";
import React from "react";

export function SectionKpisTab({ sectionId }: { sectionId: string }) {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { appendToKpiDraft, setIsPlacementsLocked, setHref } = useKPIsStore();
  const pathname = usePathname();

  const { addNewKPI } = locale.user.kpis;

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

  return (
    <section className="flex flex-col gap-4">
      <div className="flex justify-end px-5">
        <Button size="sm" color="primary" onPress={handleAddNewKPI}>
          {addNewKPI.title}
        </Button>
      </div>

      <KPIsListings entityId={sectionId} place="section" />
    </section>
  );
}
