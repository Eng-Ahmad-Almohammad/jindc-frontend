"use client";

import { useGetIndicatorsChartsData } from "@/hooks";
import { Button, Spinner } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { IndicatorChartType } from "@workspace/types";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

import { IndicatorChartCard } from "./indicator-chart-card";
import { IndicatorChartDetailedCard } from "./indicator-chart-detailed-card";

export function IndicatorsCharts({
  selectedTopicId,
  sectionPath,
}: {
  selectedTopicId?: string | null;
  sectionPath?: string;
}) {
  const { locale } = useI18n();
  const router = useCustomRouter();
  const pathname = usePathname();

  const { data: chartData, isPending } = useGetIndicatorsChartsData({
    place: "main",
    topicId: selectedTopicId || undefined,
  });

  const [selectedIndicator, setSelectedIndicator] = useState<
    | (IndicatorChartType & {
        index: number;
      })
    | null
  >(null);

  const { buttons } = locale.common.global;

  // Reset selected indicator when navigating back to landing page
  useEffect(() => {
    if (pathname && !pathname.includes("/topic/")) {
      setSelectedIndicator(null);
    }
  }, [pathname]);

  if (isPending) {
    return <Spinner color="primary" size="lg" className="my-20" />;
  }

  console.log(chartData?.data?.kpis);

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 pt-5">
      {chartData?.data?.kpis?.map((card, index) => (
        <IndicatorChartCard
          key={card?.id}
          index={index}
          card={{ ...card, index }}
          setSelectedIndicator={setSelectedIndicator}
          selectedIndicator={selectedIndicator}
        />
      ))}

      <IndicatorChartDetailedCard
        selectedIndicator={selectedIndicator}
        className="md:col-span-2"
        dataLength={chartData?.data?.kpis?.length || 0}
      />

      <Button
        radius="none"
        className="ms-auto w-fit bg-white md:col-span-2"
        size="sm"
        isDisabled={!selectedTopicId}
        style={{
          order: (chartData?.data?.kpis?.length || 0) + 1,
        }}
        onPress={() => {
          if (selectedTopicId) {
            router.push({
              href: sectionPath
                ? WebRoutes.TOPIC_SECTION_PAGE?.replace(
                    "TOPIC_ID",
                    selectedTopicId,
                  )?.replace("SECTION_ID", sectionPath)
                : WebRoutes.TOPIC_PAGE?.replace("TOPIC_ID", selectedTopicId),
            });
          }
        }}
      >
        {buttons?.showMore}
      </Button>
    </section>
  );
}
