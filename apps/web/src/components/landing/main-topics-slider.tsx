"use client";

import { IndicatorsCharts } from "@/components/landing/indicators-charts";
import { TopicSlider } from "@/components/shared/topic-slider";
import { useGetTopicsTree } from "@/hooks";
import { WindowSize, useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import React, { useState } from "react";

export function MainTopicsSlider() {
  const { locale } = useI18n();
  const { currentScreen } = useWindowSize();
  const { data, isLoading } = useGetTopicsTree();
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const { mainTopics } = locale.web.landingPage;
  const topics = data || [];
  console.log('data',data)
  console.log('topics',topics)
  const visibleSlides: Record<WindowSize, number> = {
    base: 1,
    sm: 2,
    md: 3,
    lg: 4,
    xl: 4,
    "2xl": 5,
  };

  return (
    <TopicSlider
      topics={topics}
      isLoading={isLoading}
      selectedKey={selectedKey}
      setSelectedKey={setSelectedKey}
      visibleSlides={visibleSlides}
      currentScreen={currentScreen}
      title={mainTopics}
      renderAfterCarousel={(selectedTopicId) => (
        <IndicatorsCharts selectedTopicId={selectedTopicId} />
      )}
    />
  );
}
