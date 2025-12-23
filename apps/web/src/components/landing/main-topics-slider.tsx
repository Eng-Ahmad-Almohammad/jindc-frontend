"use client";

import { useGetMainTopics } from "@/hooks";
import { WindowSize, useWindowSize } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Carousel, CarouselSlide, cn } from "@workspace/ui";
import { DollarSign, Factory, Radio, Sprout, Trees } from "lucide-react";
import React, { useState } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, any> = {
  wifi: Radio,
  factory: Factory,
  trees: Trees,
  plant: Sprout,
  dollar: DollarSign,
};

export function MainTopicsSlider() {
  const { locale, lang } = useI18n();
  const { currentScreen } = useWindowSize();
  const { data, isLoading } = useGetMainTopics();
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const { mainTopics } = locale.web.landingPage;
  const topics = data?.data || [];

  const visibleSlides: Record<WindowSize, number> = {
    base: 1,
    sm: 2,
    md: 3,
    lg: 4,
    xl: 4,
    "2xl": 5,
  };

  return (
    <section className="w-full flex flex-col mt-5">
      <h2 className="font-bold text-xl text-black-1 rounded-2xl dark:text-gray-6 mb-4">
        {mainTopics}
      </h2>

      {isLoading && (
        <div className="flex gap-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="flex-1 h-32 bg-gray-200 animate-pulse rounded-2xl"
            />
          ))}
        </div>
      )}

      {!isLoading && (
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
          {topics.map(({ id, ...topic }, index) => {
            const Icon = iconMap[topic.type];

            return (
              <CarouselSlide
                key={id + index}
                id={id + index}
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
                  {localize({
                    lang,
                    object: topic,
                    key: "description",
                  })}
                </p>
              </CarouselSlide>
            );
          })}
        </Carousel>
      )}
    </section>
  );
}
