"use client";

import { TopicTrendChartCard, TopicTrendChartDetailedCard } from "@/components";
import { useGetTopicTrendCharts } from "@/hooks";
import { CityCode } from "@/types";
import { Button, Spinner } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { TopicTrendChartType } from "@workspace/types";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

export function TopicTrendCharts({
  selectedTopicId,
  sectionPath,
  place = "main",
  govCode,
}: {
  selectedTopicId?: string | null;
  sectionPath?: string;
  place?: "main" | "gov";
  govCode?: CityCode;
}) {
  const { locale } = useI18n();
  const router = useCustomRouter();
  const pathname = usePathname();

  const { data: chartData, isPending } = useGetTopicTrendCharts({
    place,
    topicId: selectedTopicId || undefined,
    govCode,
  });

  const [selectedChart, setSelectedChart] = useState<
    | (TopicTrendChartType & {
        index: number;
      })
    | null
  >(null);

  const { buttons } = locale.common.global;

  // Reset selected indicator when navigating back to landing page
  useEffect(() => {
    if (pathname && !pathname.includes("/topic/")) {
      setSelectedChart(null);
    }
  }, [pathname]);

  useEffect(() => {
    if (selectedTopicId) {
      setSelectedChart(null);
    }
  }, [selectedTopicId]);

  if (isPending) {
    return <Spinner color="primary" size="lg" className="my-20" />;
  }

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 pt-5">
      {chartData?.data?.kpis?.map((card, index) => (
        <TopicTrendChartCard
          key={card?.id}
          index={index}
          card={{ ...card, index }}
          setSelectedChart={setSelectedChart}
          selectedChart={selectedChart}
        />
      ))}

      <TopicTrendChartDetailedCard
        selectedChart={selectedChart}
        className="md:col-span-2"
        dataLength={chartData?.data?.kpis?.length || 0}
      />

      <Button
        radius="none"
        className="ms-auto w-fit bg-white dark:bg-gray-2 md:col-span-2"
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
