"use client";

import { ContentsSlider, TrendChartsListings } from "@/components";
import { useGetTreeRange } from "@/hooks";
import { CityCode } from "@/types";
import { Button } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { WindowSize, useCustomRouter, useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

export function TopicsSlider({
  place = "main",
}: {
  place?: "main" | "gov" | "topic";
}) {
  const { locale } = useI18n();
  const { id } = useParams();
  const { currentScreen } = useWindowSize();
  // const { data: topics, isLoading } = useGetTrends({
  //   place,
  //   govCode: id as CityCode | undefined,
  // });
  const { data: topics, isLoading } = useGetTreeRange({ from: 1, to: 2 });
  const router = useCustomRouter();
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);

  const { mainTopics } = locale.web.landingPage;
  const { buttons } = locale.common.global;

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
      (topics as Topic[])?.length &&
      !selectedTopicId &&
      (topics as Topic[])?.[0]?.id
    ) {
      setSelectedTopicId((topics as Topic[])?.[0]?.id || null);
    }
  }, [topics, selectedTopicId]);

  return (
    <section className="w-full flex flex-col gap-4 py-5">
      <ContentsSlider
        resources={(topics as Topic[]) || []}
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
            router.push({
              href: WebRoutes.TOPIC_PAGE?.replace("TOPIC_ID", selectedTopicId),
            });
          }
        }}
      >
        {buttons?.showMore}
      </Button>
    </section>
  );
}
