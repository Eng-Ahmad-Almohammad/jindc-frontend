"use client";

import { TrendChartCard, TrendChartDetailedCard } from "@/components";
import { useGetTopicTrendCharts } from "@/hooks";
import { CityCode } from "@/types";
import { Spinner } from "@heroui/react";
import { TopicTrendChartType } from "@workspace/types";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

export function TrendChartsListings({
  selectedResourceId,
  place = "main",
  govCode,
}: {
  selectedResourceId?: string | null;
  place?: "main" | "gov" | "section";
  govCode?: CityCode;
}) {
  const pathname = usePathname();

  const { data: chartData, isPending } = useGetTopicTrendCharts({
    place,
    topicId: selectedResourceId || undefined,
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
    if (selectedResourceId) {
      setSelectedChart(null);
    }
  }, [selectedResourceId]);

  if (isPending) {
    return <Spinner color="primary" size="lg" className="my-20" />;
  }

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 pt-5">
      {chartData?.data?.kpis?.map((card, index) => (
        <TrendChartCard
          key={card?.id}
          index={index}
          card={{ ...card, index }}
          setSelectedChart={setSelectedChart}
          selectedChart={selectedChart}
        />
      ))}

      <TrendChartDetailedCard
        selectedChart={selectedChart}
        setSelectedChart={setSelectedChart}
        className="md:col-span-2"
        dataLength={chartData?.data?.kpis?.length || 0}
      />
    </section>
  );
}
