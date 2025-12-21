"use client";

import { useGetMainIndicators } from "@/hooks";
import { Card, CardBody, CardFooter, CardHeader } from "@heroui/react";
import { WindowSize, useWindowSize } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Carousel, CarouselSlide, cn } from "@workspace/ui";
import { ArrowUp, DollarSign, TrendingUp } from "lucide-react";
import React from "react";

const iconColorMap = {
  green: "bg-green-500",
  red: "bg-red-500",
  gray: "bg-gray-500",
};

const borderColorMap = {
  green: "border-green-500",
  red: "border-red-500",
  gray: "border-gray-500",
};

const bgColorMap = {
  green: "bg-green-50",
  red: "bg-red-50",
  gray: "bg-gray-50",
};

const textColorMap = {
  green: "text-green-500",
  red: "text-red-500",
  gray: "text-gray-500",
};

export function MainIndicators() {
  const { locale, lang } = useI18n();
  const { currentScreen } = useWindowSize();
  const { data, isLoading } = useGetMainIndicators();

  const { mainIndicators } = locale.web.landingPage;
  const indicators = data?.payload || [];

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
          {indicators.map((indicator) => {
            const Icon =
              indicator.iconType === "money" ? DollarSign : TrendingUp;

            const isPositive = indicator.changePercentage >= 0;

            return (
              <CarouselSlide
                key={indicator.id}
                id={indicator.id}
                className="h-full"
              >
                <Card
                  className={cn(
                    "rounded-2xl shadow-sm h-full p-4 flex flex-col gap-4 mx-auto transition ease-soft-spring duration-500",
                    "bg-linear-to-l from-white to-white",
                    "hover:-translate-y-1 hover:to-gray-11 hover:w-[95%]",
                  )}
                >
                  <CardHeader className="flex items-start justify-between gap-2 p-0">
                    <Icon
                      className={`${iconColorMap[indicator.iconColor]} size-6 text-white rounded-full p-1 shrink-0`}
                    />

                    <h3 className="text-start text-sm font-medium text-gray-700 dark:text-gray-300 flex-1 line-clamp-2">
                      {localize({
                        lang,
                        object: indicator,
                        key: "name",
                      })}
                    </h3>
                  </CardHeader>

                  <CardBody className="grid grid-cols-2 p-0 items-center">
                    <p className="text-start text-2xl font-bold text-black-1 col-span-2 dark:text-gray-6">
                      {indicator.currentValue.toLocaleString()}
                    </p>

                    <p className="text-start text-xs text-gray-500 dark:text-gray-400">
                      {mainIndicators?.currentMonth}
                    </p>

                    <div
                      className={cn(
                        "flex items-center gap-1 p-1 rounded-full text-xs h-fit",
                        bgColorMap[indicator.iconColor],
                        borderColorMap[indicator.iconColor],
                        textColorMap[indicator.iconColor],
                        "border",
                      )}
                    >
                      <ArrowUp className={cn("size-3")} />

                      <span className={cn()}>
                        {isPositive ? "+" : ""}
                        {indicator.changePercentage.toFixed(1)}%
                      </span>
                    </div>
                  </CardBody>

                  <CardFooter className="p-1 text-gray-500 text-xs dark:text-gray-400 flex justify-between items-center">
                    <p>{mainIndicators?.prevMonth}</p>
                    <p>{indicator.previousValue.toLocaleString()}</p>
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
