"use client";

import { WindowSize } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";
import { Carousel, CarouselSlide, cn } from "@workspace/ui";
import { DollarSign } from "lucide-react";
import * as LucideIcons from "lucide-react";
import React, { Dispatch, SetStateAction } from "react";

// Convert icon key (e.g., "ambulance" or "ambulance-icon") to component name (e.g., "Ambulance")
const toComponentName = (iconKey: string): string => {
  return iconKey
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
};

// Get icon component from LucideIcons based on icon name
const getIconComponent = (
  iconName: string | undefined,
): React.ComponentType<{ className?: string }> => {
  if (!iconName) {
    return DollarSign; // Default fallback icon
  }

  const componentName = toComponentName(iconName);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Icon = (LucideIcons as any)[componentName] as
    | React.ComponentType<{ className?: string }>
    | undefined;

  return Icon || DollarSign; // Fallback to DollarSign if icon not found
};

export type TopicSliderProps = {
  topics: Topic[];
  isLoading?: boolean;
  selectedKey: string | null;
  setSelectedKey: Dispatch<SetStateAction<string | null>>;
  visibleSlides: Record<WindowSize, number>;
  currentScreen: WindowSize;
  title?: string;
  loadingSkeletonCount?: number;
  renderAfterCarousel?: (selectedTopicId: string | null) => React.ReactNode;
  className?: string;
};

export function TopicSlider({
  topics,
  isLoading = false,
  selectedKey,
  setSelectedKey,
  visibleSlides,
  currentScreen,
  title,
  loadingSkeletonCount = 5,
  renderAfterCarousel,
  className,
}: TopicSliderProps) {
  const { lang } = useI18n();
  const filteredTopics = topics.filter((topic) => topic.id);

  // Extract selected topic ID from selectedKey (format: topic.id + index)
  const selectedTopicId = selectedKey
    ? filteredTopics.find((t, idx) => t.id && `${t.id}${idx}` === selectedKey)
        ?.id || null
    : null;

  return (
    <section className={cn("w-full flex flex-col mt-5", className)}>
      {title && (
        <h2 className="font-bold text-xl text-black-1 rounded-2xl dark:text-gray-6 mb-4">
          {title}
        </h2>
      )}

      {isLoading && (
        <div className="flex gap-4">
          {Array.from({ length: loadingSkeletonCount }).map((_, i) => (
            <div
              key={i}
              className="flex-1 h-32 bg-gray-200 animate-pulse rounded-2xl"
            />
          ))}
        </div>
      )}

      {!isLoading && (
        <>
          <Carousel
            visibleSlides={visibleSlides[currentScreen]}
            step={1}
            className={cn("w-full py-3")}
            selectedKey={selectedKey}
            setSelectedKey={(key) => {
              setSelectedKey(key);
            }}
            classNames={{
              innerWrapper: "gap-0",
            }}
          >
            {filteredTopics.map((topic, index) => {
              const Icon = getIconComponent(topic.topic_metadata?.icon);
              const topicId = topic.id || `topic-${index}`;

              return (
                <CarouselSlide
                  key={topicId + index}
                  id={topicId + index}
                  className={cn(
                    "text-black-1 grid grid-cols-[33px_auto] grid-rows-[auto_auto] gap-1 w-full h-full",
                    "after:absolute after:-bottom-3 after:left-0",
                    "after:h-0.5 after:w-full after:bg-green-2 after:rounded-lg",
                    "after:scale-x-0 after:transition-transform",
                    "before:absolute before:-bottom-3 before:left-0",
                    "before:h-0.5 before:w-full before:bg-gray-12 before:rounded-lg",
                  )}
                  activeClassName={cn("text-green-2", "after:scale-x-100")}
                >
                  <Icon className="size-8 row-span-2" />

                  <h3 className="text-start text-xl font-bold">
                    {localize({
                      lang,
                      object: topic,
                      key: "name",
                    })}
                  </h3>

                  <p className="text-start text-xs text-gray-500">
                    {topic?.children_hierarchy?.map((section, idx) => (
                      <span key={section.id}>
                        {localize({
                          lang,
                          object: section,
                          key: "name",
                        })}
                        {idx < (topic?.children_hierarchy?.length || 0) - 1 && ", "}
                      </span>
                    ))}
                  </p>
                </CarouselSlide>
              );
            })}
          </Carousel>
          {renderAfterCarousel && renderAfterCarousel(selectedTopicId)}
        </>
      )}
    </section>
  );
}
