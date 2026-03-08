"use client";

import { FollowComponent } from "@/components";
import { Tooltip } from "@heroui/react";
import { WindowSize } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Section, Topic } from "@workspace/types";
import { Carousel, CarouselSlide, cn } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { Star } from "lucide-react";
import React, { Dispatch, SetStateAction } from "react";

export type ContentsSliderProps = {
  resources: (Topic | Section)[];
  isLoading?: boolean;
  selectedKey: string | null;
  setSelectedKey: Dispatch<SetStateAction<string | null>>;
  visibleSlides: Record<WindowSize, number>;
  currentScreen: WindowSize;
  title?: string;
  loadingSkeletonCount?: number;
  className?: string;
};

export function ContentsSlider({
  resources = [],
  isLoading = false,
  selectedKey,
  setSelectedKey,
  visibleSlides,
  currentScreen,
  title,
  loadingSkeletonCount = 5,
  className,
}: ContentsSliderProps) {
  const { locale, lang } = useI18n();

  const { empty } = locale.common.global;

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
            className={cn("w-full py-3")}
            selectedKey={selectedKey}
            setSelectedKey={(key) => {
              // Prevent deselection - if clicking the same item, keep it selected
              // Only allow null if explicitly needed, otherwise keep the current selection
              if (key === null && selectedKey) {
                // If trying to deselect but we have a selection, keep it
                return;
              }
              setSelectedKey(key);
            }}
            classNames={{
              innerWrapper: "gap-0",
            }}
          >
            {resources?.map((resource) => {
              const LucideIcon = resource?.metadata?.icon
                ? getLucideIconComponent(resource?.metadata?.icon)
                : null;

              return (
                <CarouselSlide
                  key={resource?.id}
                  id={resource?.id || ""}
                  className={cn(
                    "text-black-1 dark:text-gray-2 grid grid-cols-[33px_auto] gap-1 w-full h-full",
                    "after:absolute after:-bottom-3 after:left-0",
                    "after:h-0.5 after:w-full after:bg-green-2 after:rounded-lg",
                    "after:scale-x-0 after:transition-transform",
                    "before:absolute before:-bottom-3 before:left-0",
                    "before:h-0.5 before:w-full before:bg-gray-12 before:rounded-lg",
                  )}
                  activeClassName={cn(
                    "text-green-2 dark:text-green-2",
                    "after:scale-x-100",
                  )}
                >
                  <div className="flex col-span-full justify-between gap-1 w-full h-full">
                    <div className="flex items-center gap-2">
                      {LucideIcon && <LucideIcon className="size-7" />}
                      <Tooltip
                        content={
                          <div className="max-w-xs whitespace-normal wrap-break-word">
                            {localize({ lang, object: resource, key: "name" })}
                          </div>
                        }
                      >
                        <h3
                          className={cn(
                            "text-start text-xl font-bold line-clamp-2",
                            !LucideIcon && "col-span-2",
                          )}
                        >
                          {localize({ lang, object: resource, key: "name" })}
                        </h3>
                      </Tooltip>
                    </div>
                    <FollowComponent
                      topicId={resource?.id ?? ""}
                      isFollowing={true}
                      variant="light"
                    >
                      <Star size={16} />
                    </FollowComponent>
                  </div>
                  <p className="text-start text-xs text-gray-500 col-span-full">
                    {(
                      resource?.children_hierarchy ||
                      (resource as Topic)?.sections ||
                      []
                    )?.map((section, idx) => (
                      <span key={section.id}>
                        {localize({
                          lang,
                          object: section,
                          key: "name",
                        })}

                        {idx <
                          (
                            resource?.children_hierarchy ||
                            (resource as Topic)?.sections ||
                            []
                          ).length -
                            1 && ", "}
                      </span>
                    ))}
                  </p>
                </CarouselSlide>
              );
            })}
          </Carousel>

          {resources?.length === 0 && (
            <p className="mx-auto my-5">{empty?.content}</p>
          )}
        </>
      )}
    </section>
  );
}
