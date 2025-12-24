"use client";

import { useGetIndicatorsChartsData } from "@/hooks";
import { Button, Card, CardBody, CardFooter } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { IndicatorChartType } from "@workspace/types";
import { cn } from "@workspace/ui";
import { DollarSign, TrendingUp } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

import { IndicatorChart } from "./indicator-chart";
import { IndicatorChartDetailedCard } from "./indicator-chart-detailed-card";

export function IndicatorsCharts({
  selectedTopicId,
  sectionpath,
  mainTopicId,
}: {
  selectedTopicId?: string | null;
  sectionpath?: string;
  mainTopicId?: string;
}) {
  const { locale, lang } = useI18n();
  const { data: chartData } = useGetIndicatorsChartsData();
  const router = useRouter();
  const pathname = usePathname();
  console.log("sectionpath", sectionpath);
  console.log("selectedTopicId", selectedTopicId);
  const [selectedIndicator, setSelectedIndicator] = useState<
    | (IndicatorChartType & {
        index: number;
      })
    | null
  >(null);

  // Reset selected indicator when navigating back to landing page
  useEffect(() => {
    if (pathname && !pathname.includes("/topic/")) {
      setSelectedIndicator(null);
    }
  }, [pathname]);

  const { buttons, numbers } = locale.common.global;

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 pt-5">
      {chartData?.data?.map((card, index) => {
        const isSelected = card?.id === selectedIndicator?.id;

        return (
          <Card
            key={card?.id}
            className={cn(
              "bg-white p-4 flex flex-col border border-gray-10 gap-4 justify-between items-center sm:flex-row",
              isSelected && "bg-gray-6 border-green-3",
            )}
            shadow="sm"
            radius="sm"
            isPressable
            style={{
              order: index + 1,
            }}
            onPress={() => {
              setSelectedIndicator(
                selectedIndicator?.id === card?.id
                  ? null
                  : {
                      ...card,
                      index: index + 1,
                    },
              );
            }}
          >
            <CardBody className="p-0 sm:h-full flex flex-col">
              <div className="flex items-center gap-2">
                <TrendingUp className="rounded-sm p-2 bg-green-2 text-white size-7" />

                <p className="text-start text-sm text-blue-1">
                  {localize({
                    key: "name",
                    lang,
                    object: card,
                  })}
                </p>
              </div>

              <div className="flex items-center gap-2 mt-4 sm:ps-10">
                <p className="flex items-center gap-1">
                  <span className="text-start text-lg font-bold">
                    {card?.value}
                  </span>
                  <DollarSign className="size-4" />
                </p>

                <p className="text-start text-xs text-gray-13 font-light">
                  {numbers?.billion}
                </p>
              </div>

              <p className="text-start text-xs text-gray-13 font-light flex items-center gap-1 sm:ps-10 mt-1">
                <span>{card?.source}</span>
                <span>{"-"}</span>
                <span>{card?.year}</span>
              </p>
            </CardBody>

            <CardFooter className="p-0 sm:h-full">
              <IndicatorChart data={card?.data} />
            </CardFooter>
          </Card>
        );
      })}

      <IndicatorChartDetailedCard
        selectedIndicator={selectedIndicator}
        className="md:col-span-2"
        dataLength={chartData?.data?.length || 0}
      />

      <Button
        radius="none"
        className="ms-auto w-fit bg-white md:col-span-2"
        size="sm"
        isDisabled={!selectedTopicId}
        style={{
          order: (chartData?.data?.length || 0) + 1,
        }}
        onPress={() => {
          // Navigate to topic page using the selected topic ID from the main topics slider
          console.log("Show More clicked, selectedTopicId:", selectedTopicId);
          if (selectedTopicId) {
            const path = sectionpath
              ? `/${lang}/topic/${mainTopicId}/${sectionpath}`
              : `/${lang}/topic/${selectedTopicId}`;
            console.log("Navigating to:", path);
            // Use router.push with scroll option to ensure navigation happens
            router.push(path);
          } else {
            console.warn(
              "selectedTopicId is null or undefined, button should be disabled",
            );
          }
        }}
      >
        {buttons?.showMore}
      </Button>
    </section>
  );
}
