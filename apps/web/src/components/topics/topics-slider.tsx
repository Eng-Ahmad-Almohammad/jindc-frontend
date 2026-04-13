"use client";

import { ContentsSlider, TrendChartsListings } from "@/components";
import { useGetTreeRange } from "@/hooks";
import { Button } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { WindowSize, useCustomRouter, useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { CityCode } from "@workspace/types";
import { Topic } from "@workspace/types";
import { useParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";

const visibleSlides: Record<WindowSize, number> = {
  base: 1,
  sm: 2,
  md: 3,
  lg: 4,
  xl: 4,
  "2xl": 5,
};

export function TopicsSlider({
  place = "main",
}: {
  place?: "main" | "gov" | "topic";
}) {
  const { locale } = useI18n();
  const { id } = useParams();
  const { push } = useCustomRouter();
  const { currentScreen } = useWindowSize();
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);

  const { data, isLoading } = useGetTreeRange({ from: 1, to: 2 });

  const topics = useMemo(
    () => (Array.isArray(data?.data) ? data?.data : []) as Topic[],
    [data],
  );

  const { mainTopics } = locale.web.landingPage;
  const { buttons } = locale.common.global;

  useEffect(() => {
    if (topics?.length && !selectedTopicId && topics?.[0]?.id) {
      setSelectedTopicId(topics?.[0]?.id);
    }
  }, [topics, selectedTopicId]);

  return (
    <section className="w-full flex flex-col gap-4 py-5">
      <ContentsSlider
        resources={topics || []}
        isLoading={isLoading}
        selectedKey={selectedTopicId}
        setSelectedKey={setSelectedTopicId}
        visibleSlides={visibleSlides}
        currentScreen={currentScreen}
        title={mainTopics}
      />

      <TrendChartsListings
        resourceId={selectedTopicId || undefined}
        place={place}
        govCode={(id as CityCode) || undefined}
      />

      <Button
        radius="none"
        className="ms-auto w-fit bg-white dark:bg-gray-2 md:col-span-2"
        size="sm"
        isDisabled={!selectedTopicId}
        onPress={() => {
          if (selectedTopicId) {
            push({
              href: WebRoutes.TOPIC_PAGE?.replace("TOPIC_ID", selectedTopicId),
              options: {
                preserveParams: false,
              },
            });
          }
        }}
      >
        {buttons?.showMore}
      </Button>
    </section>
  );
}
