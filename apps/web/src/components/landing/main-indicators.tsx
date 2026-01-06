"use client";

import { useGetMainIndicators } from "@/hooks";
import { Card, CardBody, CardFooter, CardHeader, Divider } from "@heroui/react";
import { WindowSize, useWindowSize } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Carousel, CarouselSlide, cn } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { ArrowUp, Circle } from "lucide-react";
import { useParams } from "next/navigation";
import React from "react";

const visibleSlides: Record<WindowSize, number> = {
  base: 1,
  sm: 2,
  md: 3,
  lg: 4,
  xl: 4,
  "2xl": 5,
};

export function MainIndicators({
  place,
}: {
  place: "main" | "gov" | "topic" | "section";
}) {
  const { locale, lang } = useI18n();
  const { currentScreen } = useWindowSize();
  const params = useParams();

  const { data: indicators, isLoading } = useGetMainIndicators({
    gov_code: place === "gov" ? (params?.["id"] as string) : undefined,
    place: "main",
  });

  const { mainIndicators } = locale.web.landingPage;

  return (
    <section className="w-full flex flex-col mt-5">
      <h2 className="font-bold text-xl text-black-1 rounded-2xl dark:text-gray-6 mb-4">
        {mainIndicators?.title}
      </h2>

      {isLoading && (
        <div className="flex gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="flex-1 h-48 bg-gray-200 animate-pulse rounded-2xl"
            />
          ))}
        </div>
      )}

      {!isLoading && (
        <Carousel
          visibleSlides={visibleSlides[currentScreen]}
          step={1}
          className="w-full py-3"
        >
          {indicators?.data?.map((indicator) => {
            const Icon = getLucideIconComponent(indicator.icon) || Circle;

            const isPositive =
              indicator?.change !== null &&
              indicator?.change !== undefined &&
              indicator?.change >= 0;

            return (
              <CarouselSlide
                key={indicator?.id || ""}
                id={indicator?.id || ""}
                className="h-full"
              >
                <Card
                  className={cn(
                    "rounded-2xl shadow-sm h-full p-4  flex flex-col gap-4 mx-auto transition ease-soft-spring duration-500",
                    "bg-linear-to-l from-white to-white",
                    "hover:-translate-y-1 hover:to-gray-11 hover:w-[95%]",
                  )}
                >
                  <CardHeader className="flex items-center justify-between gap-2 p-0">
                    <Icon
                      className="size-8  rounded-full p-1 shrink-0"
                      style={{
                        border: `1px solid ${indicator.iconColor}`,
                        color: indicator.iconColor,
                      }}
                    />

                    <h3 className="text-start text-sm font-medium text-black-1 dark:text-gray-6 flex-1 line-clamp-2">
                      {localize({
                        lang,
                        object: indicator,
                        key: "name",
                      })}
                    </h3>
                  </CardHeader>

                  <CardBody className="grid grid-cols-2 p-0 items-center overflow-y-visible">
                    <div className="flex items-baseline gap-2 col-span-2 text-2xl font-bold text-black-1 dark:text-gray-6">
                      <p className="text-start">
                        {indicator?.currentValue?.toLocaleString()}
                      </p>
                      <p className="text-start text-sm">
                        {localize({
                          lang,
                          object: indicator,
                          key: "unit",
                        })}
                      </p>
                    </div>

                    <p className="text-start text-xs text-gray-500  dark:text-gray-400">
                      {indicator?.refresh_period === "year"
                        ? mainIndicators.currentYear
                        : indicator?.refresh_period === "quarter"
                          ? mainIndicators.currentQuarter
                          : mainIndicators?.currentMonth}
                    </p>

                    {indicator?.change !== null && indicator?.changeColor && (
                      <div className="flex justify-end">
                        <div
                          className={cn(
                            "flex items-center gap-1 p-1 rounded-full text-xs h-fit border ",
                          )}
                          style={{
                            backgroundColor: `${indicator.changeColor}20`, // 20 = ~12% opacity
                            borderColor: indicator.changeColor,
                            color: indicator.changeColor,
                          }}
                        >
                          <ArrowUp
                            className={cn(
                              "size-3",
                              !isPositive && "rotate-180",
                            )}
                          />

                          <span>
                            {isPositive ? "+" : ""}
                            {indicator?.change?.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    )}
                  </CardBody>

                  <Divider className="my-2" />

                  <CardFooter className="p-1 text-gray-500 border-t border-gray-300 text-xs dark:text-gray-400 flex justify-between items-center">
                    <p>
                      {indicator?.refresh_period === "year"
                        ? mainIndicators.prevYear
                        : indicator?.refresh_period === "quarter"
                          ? mainIndicators.prevQuarter
                          : mainIndicators?.prevMonth}
                    </p>
                    <p>
                      {indicator?.previousValue !== null
                        ? indicator?.previousValue?.toLocaleString()
                        : "-"}
                    </p>
                  </CardFooter>
                </Card>
              </CarouselSlide>
            );
          })}
        </Carousel>
      )}
    </section>
  );
}
