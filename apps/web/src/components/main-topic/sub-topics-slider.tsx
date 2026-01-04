"use client";
import { WindowSize, useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { Section, Topic } from "@workspace/types";
import React, { useState } from "react";

import { IndicatorsCharts } from "../landing/indicators-charts";
import { TopicSlider } from "../shared/topic-slider";

export function SubTopicsSlider({
  sections,
  mainTopicId,
}: {
  sections?: Section[];
  mainTopicId?: string;
}) {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const { currentScreen } = useWindowSize();
  const { locale } = useI18n();

  const { subTopics } = locale.web.mainTopics;

  const visibleSlides: Record<WindowSize, number> = {
    base: 1,
    sm: 2,
    md: 3,
    lg: 4,
    xl: 4,
    "2xl": 5,
  };

  const transformedTopics: Topic[] =
    sections?.map((item) => ({
      id: item.id,
      name_en: item.name_en,
      name_ar: item.name_ar,
      description_en: item.description_en,
      description_ar: item.description_ar,
      parent: item.parent,
      topic_metadata: {
        icon: item.topic_metadata?.icon,
        quality_standards_file: item.topic_metadata?.quality_standards_file,
      },
      dashboards: item.dashboards,
    })) ?? [];

  return (
    <div>
      <TopicSlider
        topics={[]}
        selectedKey={selectedKey}
        setSelectedKey={setSelectedKey}
        visibleSlides={visibleSlides}
        currentScreen={currentScreen}
        title={subTopics}
        // endContent={
        //   <IndicatorsCharts
        //     selectedTopicId={selectedTopicId}
        //     sectionPath={`/${selectedTopicId}`}
        //     mainTopicId={mainTopicId}
        //   />
        // }
      />
    </div>
  );
}
