"use client";
import { ContentsSlider, TrendChartsListings } from "@/components";
import { useGetTreeRange } from "@/hooks";
import { Button } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { WindowSize, useCustomRouter, useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { Section, Topic } from "@workspace/types";
import React, { useEffect, useMemo, useState } from "react";

export function SectionsSlider({
  topicId,
  sections = [],
}: {
  topicId: string;
  sections?: Section[];
}) {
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
  const resolvedSections = useMemo(
    () => (sections.length ? sections : topic?.sections || []),
    [sections, topic?.sections],
  );
  const sectionIdsKey = useMemo(
    () => resolvedSections.map(({ id }) => id || "").join("|"),
    [resolvedSections],
  );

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
    const firstSectionId = resolvedSections[0]?.id || null;

    setSelectedSectionId((currentSectionId) => {
      if (
        currentSectionId &&
        resolvedSections.some(({ id }) => id === currentSectionId)
      ) {
        return currentSectionId;
      }

      return firstSectionId;
    });
  }, [topicId, resolvedSections, sectionIdsKey]);

  return (
    <section className="w-full flex flex-col gap-4 pt-5 pb-10">
      <ContentsSlider
        resources={resolvedSections}
        selectedKey={selectedSectionId}
        setSelectedKey={setSelectedSectionId}
        visibleSlides={visibleSlides}
        currentScreen={currentScreen}
        title={subTopics}
        isLoading={!resolvedSections.length && isLoading}
      />
      {!!resolvedSections.length && (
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
              options: {
                preserveParams: false,
              },
            });
          }}
        >
          {buttons?.showMore}
        </Button>
      )}
    </section>
  );
}
