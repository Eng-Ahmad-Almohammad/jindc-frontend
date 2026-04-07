"use client";

import {
  MainTopicsContent,
  ModelingContent,
  PlatformContent,
  SelectiveIndicatorsContent,
} from "@/components";
import { tabsMapping } from "@/constants";
import { useGetMinistryPlanningIndicatorSection } from "@/hooks";
import { TabKey } from "@/types";
import { Skeleton } from "@heroui/react";
import { PortalId, WebRoutes, ZIndexLayer } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { Portal, cn } from "@workspace/ui";
import React, { ReactNode, useMemo, useState } from "react";

export function DesktopTabs() {
  const [selectedKey, setSelectedKey] = useState<TabKey | null>(null);
  const { locale } = useI18n();
  const { tabs } = locale.web.landingPage;
  const { push } = useCustomRouter();
  const { data: economicPerformanceSection, isPending } =
    useGetMinistryPlanningIndicatorSection();

  const economicPerformanceSectionHref = useMemo(() => {
    const topicId = economicPerformanceSection?.data?.parent?.id;
    const sectionId = economicPerformanceSection?.data?.id;

    if (!topicId || !sectionId) return null;

    return WebRoutes.SECTION_PAGE.replace("TOPIC_ID", topicId).replace(
      "SECTION_ID",
      sectionId,
    );
  }, [economicPerformanceSection]);

  const tabsContentMapping: Record<TabKey, ReactNode> = useMemo(
    () => ({
      main: <MainTopicsContent />,
      modeling: <ModelingContent />,
      platforms: <PlatformContent />,
      // statisticalServices: <StatisticalDataContent />,
      selectiveIndicators: <SelectiveIndicatorsContent />,
      ministryPlanningIndicators: null,
    }),
    [],
  );

  const tabsKeys: TabKey[] = useMemo(() => {
    return [
      "main",
      "modeling",
      "platforms",
      // "statisticalServices",
      "selectiveIndicators",
      ...(economicPerformanceSectionHref ? ["ministryPlanningIndicators"] : []),
    ] as TabKey[];
  }, [economicPerformanceSectionHref]);

  return (
    <section
      className="relative size-full hidden md:grid"
      style={{
        gridTemplateColumns: `repeat(${tabsKeys.length}, 1fr)`,
      }}
    >
      {isPending && (
        <Skeleton className="size-full col-span-full ltr:rounded-tr-2xl rtl:rounded-tl-2xl ltr:rounded-tl-2xl rtl:rounded-tr-2xl" />
      )}

      {!isPending &&
        tabsKeys?.map((key, index) => (
          <div
            key={key}
            className={cn(
              "flex items-center p-4 cursor-pointer",
              "transition hover:bg-white/90 text-xl hover:text-gray-8",
              tabsMapping[key],
              selectedKey === key && "bg-green-1",
              index === 0 && "ltr:rounded-tl-2xl rtl:rounded-tr-2xl",
              index === tabsKeys.length - 1 &&
                "ltr:rounded-tr-2xl rtl:rounded-tl-2xl",
            )}
            onClick={() => {
              if (
                key === "ministryPlanningIndicators" &&
                economicPerformanceSectionHref
              ) {
                push({ href: economicPerformanceSectionHref });
              } else {
                setSelectedKey(selectedKey === key ? null : key);
              }
            }}
          >
            {tabs[key as keyof typeof tabs]}
          </div>
        ))}

      <div
        className={cn(
          "absolute w-full top-full overflow-hidden transition-all",
          selectedKey && "bg-green-1",
          selectedKey ? "grid grid-cols-1 max-h-[1000px] p-8" : "max-h-0 p-0",
        )}
        style={{ zIndex: ZIndexLayer.LAYER_2 }}
      >
        {selectedKey && tabsContentMapping[selectedKey]}
      </div>

      <Portal containerId={PortalId.LANDING_TABS_OVERLAY}>
        {!!selectedKey && (
          <div
            onClick={() => setSelectedKey(null)}
            className="fixed top-0 left-0 w-screen h-screen cursor-pointer"
            style={{ zIndex: ZIndexLayer.LAYER_2 }}
          />
        )}
      </Portal>
    </section>
  );
}
