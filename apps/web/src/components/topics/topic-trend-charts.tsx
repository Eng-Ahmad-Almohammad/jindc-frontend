"use client";

import { TopicTrendChartCard, TopicTrendChartDetailedCard } from "@/components";
import { useGetTopicTrendCharts } from "@/hooks";
import { CityCode } from "@/types";
import { Spinner } from "@heroui/react";
import { TopicTrendChartType } from "@workspace/types";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

export function TopicTrendCharts({
  selectedTopicId,
  place = "main",
  govCode,
}: {
  selectedTopicId?: string | null;
  place?: "main" | "gov";
  govCode?: CityCode;
}) {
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
        setSelectedChart={setSelectedChart}
        className="md:col-span-2"
        dataLength={chartData?.data?.kpis?.length || 0}
      />
    </section>
  );
}
