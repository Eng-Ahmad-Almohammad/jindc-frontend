"use client";

import { useGetKpis } from "@/hooks";
import { Card, CardBody, CardFooter, CardHeader, Divider } from "@heroui/react";
import { WindowSize, useWindowSize } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Carousel, CarouselSlide, WebTitle, cn } from "@workspace/ui";
import {
  getCurrentPeriod,
  getLucideIconComponent,
  getPreviousPeriod,
} from "@workspace/utils";
import { ArrowUp, Circle } from "lucide-react";
import { useParams } from "next/navigation";
import React, { useMemo } from "react";

const visibleSlides: Record<WindowSize, number> = {
  base: 1,
  sm: 2,
  md: 3,
  lg: 4,
  xl: 4,
  "2xl": 5,
};

export function MainIndicators({
  place = "main",
}: {
  place: "main" | "gov" | "topic" | "section";
}) {
  const { locale, lang } = useI18n();
  const { currentScreen } = useWindowSize();
  const params = useParams();

  const { empty } = locale.common.global;
  const { mainIndicators } = locale.web.landingPage;

  const { data: indicators, isLoading } = useGetKpis({
    params: {
      ...(place == "gov"
        ? {
            gov_code: params?.["id"] as string,
          }
        : {}),
      ...(place == "topic" ? { place, id: params?.["topicId"] as string } : {}),
      ...(place == "section"
        ? { place, id: params?.["sectionId"] as string }
        : {}),
      ...(place == "main" ? { place } : {}),
    },
  });

  const getCurrentPeriodValue = useMemo(() => {
    return (
      period?: string,
      {
        currentYear,
        currentQuarter,
      }: { currentYear?: string; currentQuarter?: string } = {},
    ) => {
      if (!period) return "";
      return getCurrentPeriod(period, lang, {
        currentYear,
        currentQuarter,
      });
    };
  }, [lang]);

  const getPreviousPeriodValue = useMemo(() => {
    return (
      period: string,
      {
        currentYear,
        currentQuarter,
      }: { currentYear?: string; currentQuarter?: string } = {},
    ) => {
      if (!period) return "";
      return getPreviousPeriod(period, lang, {
        currentYear,
        currentQuarter,
      });
    };
  }, [lang]);

  return (
    <section className="w-full flex flex-col mt-5">
      <WebTitle title={mainIndicators?.title} />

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
        <>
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
              const hasChangeValue =
                indicator?.change !== null && indicator?.change !== undefined;
              const changeColor =
                hasChangeValue
                  ? isPositive
                    ? indicator?.positive_change_color || "#16a34a"
                    : indicator?.negative_change_color || "#dc2626"
                  : "#6b7280";

              return (
                <CarouselSlide
                  key={indicator?.id || ""}
                  id={indicator?.id || ""}
                  className="h-full"
                >
                  <Card
                    shadow="lg"
                    className={cn(
                      "rounded-2xl h-[225px] p-4  flex flex-col gap-3 mx-auto transition ease-soft-spring duration-500 ",
                      "bg-linear-to-l from-white to-white dark:from-gray-8 dark:to-gray-8",
                      "hover:-translate-y-1 hover:to-gray-11 hover:w-[95%]",
                    )}
                  >
                    <CardHeader className="flex items-center justify-between gap-2 p-0">
                      <Icon
                        className="size-8  rounded-full p-1 shrink-0"
                        style={{
                          border: `1px solid ${indicator.icon_color}`,
                          color: indicator.icon_color,
                        }}
                      />

                      <h3 className="text-start text-base font-medium text-black-1 dark:text-gray-6 flex-1 line-clamp-2">
                        {localize({
                          lang,
                          object: indicator,
                          key: "name",
                        })}
                      </h3>
                    </CardHeader>

                    <CardBody className="grid grid-cols-3 p-0 items-center overflow-y-visible">
                      <div className="flex items-baseline gap-2 col-span-3 text-2xl font-bold text-black-1 dark:text-gray-6">
                        <p className="text-start text-3xl">
                          {indicator?.currentValue != null
                            ? (() => {
                                const value = indicator.currentValue;
                                const rounded = Math.round(value * 100) / 100;
                                return rounded % 1 === 0
                                  ? rounded.toLocaleString(undefined, {
                                      minimumFractionDigits: 0,
                                      maximumFractionDigits: 0,
                                    })
                                  : rounded.toLocaleString(undefined, {
                                      minimumFractionDigits: 2,
                                      maximumFractionDigits: 2,
                                    });
                              })()
                            : "-"}
                        </p>
                        <p className="text-start text-2xl ">
                          {localize({
                            lang,
                            object: indicator,
                            key: "unit",
                          })}
                        </p>
                      </div>
                      <p className="text-start text-sm text-gray-500 col-span-2  dark:text-gray-400">
                        {getCurrentPeriodValue(indicator?.refresh_period, {
                          currentYear: indicator?.current_year,
                          currentQuarter: indicator?.current_quarter,
                        })}
                      </p>

                      <div className="flex justify-end">
                        <div
                          className={`flex flex-row-reverse items-center gap-1 p-1 rounded-full  text-xs h-fit border`}
                          style={{
                            backgroundColor: `${changeColor}20`, // 20 = ~12% opacity
                            borderColor: changeColor,
                            color: changeColor,
                          }}
                        >
                          <ArrowUp
                            className={cn(
                              "size-3",
                              hasChangeValue && !isPositive && "rotate-180",
                            )}
                          />

                          <span>
                            {hasChangeValue && isPositive ? "+" : ""}
                            {hasChangeValue
                              ? indicator?.change?.toLocaleString()
                              : "-"}
                          </span>
                        </div>
                      </div>
                    </CardBody>

                    <Divider className=" bg-gray-300 visible" />

                    <CardFooter className="p-1 text-gray-500  text-sm dark:text-gray-400 flex justify-between items-center">
                      <p>
                        {getPreviousPeriodValue(
                          indicator?.refresh_period ?? "",
                          {
                            currentYear: indicator?.current_year,
                            currentQuarter: indicator?.current_quarter,
                          },
                        )}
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

          {indicators?.data?.length === 0 && (
            <p className="mx-auto my-5">{empty?.content}</p>
          )}
        </>
      )}
    </section>
  );
}
