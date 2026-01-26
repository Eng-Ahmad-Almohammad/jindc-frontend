"use client";

import { TrendChartCard, TrendChartDetailedCard } from "@/components";
import { useGetTrendCharts } from "@/hooks";
import { CityCode } from "@workspace/types";
import { Spinner } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { TopicTrendChartType } from "@workspace/types";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

export function TrendChartsListings({
  resourceId,
  place = "main",
  placeId,
  govCode,
}: {
  resourceId?: string;
  place?: "main" | "gov" | "topic";
  govCode?: CityCode;
  placeId?: string;
}) {
  const pathname = usePathname();
  const { locale } = useI18n();

  const { data: chartData, isPending } = useGetTrendCharts({
    place,
    resourceId,
    govCode,
    placeId,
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
    if (resourceId) {
      setSelectedChart(null);
    }
  }, [resourceId]);

  if (isPending) {
    return <Spinner color="primary" size="lg" className="my-20" />;
  }

  const kpis = chartData?.data?.kpis || [];
  const isEmpty = kpis.length === 0;

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 pt-5">
      {isEmpty ? (
        <p className="mx-auto my-5 text-gray-500 md:col-span-2">
          {locale.common.global.empty.kpis}
        </p>
      ) : (
        kpis.map((card, index) => (
          <TrendChartCard
            key={card?.id}
            index={index}
            card={{ ...card, index }}
            setSelectedChart={setSelectedChart}
            selectedChart={selectedChart}
          />
        ))
      )}

      {!isEmpty && (
        <TrendChartDetailedCard
          selectedChart={selectedChart}
          setSelectedChart={setSelectedChart}
          className="md:col-span-2"
          dataLength={kpis.length}
        />
      )}
    </section>
  );
}
