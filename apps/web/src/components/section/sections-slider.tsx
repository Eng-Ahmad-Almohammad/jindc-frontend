"use client";
import { ContentsSlider, TrendChartsListings } from "@/components";
import { useGetTreeRange } from "@/hooks";
import { Button } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { WindowSize, useCustomRouter, useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";
import React, { useEffect, useState } from "react";

export function SectionsSlider({ topicId }: { topicId: string }) {
  const { locale } = useI18n();

  const { data: resources, isLoading } = useGetTreeRange({
    node_id: topicId,
  });
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(
    null,
  );
  const { currentScreen } = useWindowSize();
  const { push } = useCustomRouter();

  const topic = resources?.data as Topic;

  const { subTopics } = locale.web.mainTopics;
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
    const topicId = topic?.sections?.[0]?.id;

    if (topicId) {
      setSelectedSectionId(topicId || null);
    }
  }, [topic]);

  return (
    <section className="w-full flex flex-col gap-4 pt-5 pb-10">
      <ContentsSlider
        resources={topic?.sections || []}
        selectedKey={selectedSectionId}
        setSelectedKey={setSelectedSectionId}
        visibleSlides={visibleSlides}
        currentScreen={currentScreen}
        title={subTopics}
        isLoading={isLoading}
      />
      {!!topic?.sections?.length && topic?.sections?.length > 0 && (
         <TrendChartsListings
        resourceId={selectedSectionId || undefined}
        place="topic"
        placeId={topicId}
      />
      )}

    

      {selectedSectionId && (
        <Button
          radius="none"
          className="ms-auto w-fit bg-white dark:bg-gray-2"
          size="sm"
          onPress={() => {
            push({
              href: WebRoutes.SECTION_PAGE.replace("TOPIC_ID", topicId).replace(
                "SECTION_ID",
                selectedSectionId || "",
              ),
            });
          }}
        >
          {buttons?.showMore}
        </Button>
      )}
    </section>
  );
}
