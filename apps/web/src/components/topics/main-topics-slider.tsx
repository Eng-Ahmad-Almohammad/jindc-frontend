"use client";

import { TopicTrendCharts, TopicsSlider } from "@/components";
import { useGetTopicsTrends } from "@/hooks";
import { CityCode } from "@/types";
import { WindowSize, useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

export function MainTopicsSlider({
  place = "main",
}: {
  place?: "main" | "gov";
}) {
  const { locale } = useI18n();
  const { id } = useParams();
  const { currentScreen } = useWindowSize();
  const { data: topics, isLoading } = useGetTopicsTrends({
    place,
    govCode: id as CityCode | undefined,
  });
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const { mainTopics } = locale.web.landingPage;

  const visibleSlides: Record<WindowSize, number> = {
    base: 1,
    sm: 2,
    md: 3,
    lg: 4,
    xl: 4,
    "2xl": 5,
  };

  useEffect(() => {
    if (
      topics?.data?.topics?.length &&
      !selectedKey &&
      topics?.data?.topics?.[0]?.id
    ) {
      setSelectedKey(topics?.data?.topics?.[0]?.id);
    }
  }, [topics?.data?.topics, selectedKey]);

  return (
    <section className="w-full flex flex-col">
      <TopicsSlider
        topics={topics?.data?.topics || []}
        isLoading={isLoading}
        selectedKey={selectedKey}
        setSelectedKey={setSelectedKey}
        visibleSlides={visibleSlides}
        currentScreen={currentScreen}
        title={mainTopics}
      />

      <TopicTrendCharts selectedTopicId={selectedKey} place={place} />
    </section>
  );
}
