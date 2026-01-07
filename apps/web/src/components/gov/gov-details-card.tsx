"use client";

import { useGetGovernorateByCode } from "@/hooks";
import { useGovernoratePopulationCalculation } from "@/hooks/helpers";
import { Card, CardBody, CardHeader, Spinner, cn } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import { LucidIconKey, MultilingualLink } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { useParams } from "next/navigation";
import React, { Fragment, ReactNode, useMemo } from "react";

export function GovDetailsCard({ className }: { className?: string }) {
  const { locale, lang } = useI18n();
  const { id } = useParams();
  const governorateCode = id as string;

  const { gov } = locale.web;
  const {
    data: governorate,
    isLoading,
    isError,
  } = useGetGovernorateByCode(governorateCode);

  // Calculate population using the hook
  const governoratePopulation = useGovernoratePopulationCalculation(
    governorate
      ? {
          growthRate: governorate.growth_rate_of_population,
          populationEndOf2024: governorate.number_of_population_in_end_of_year,
          area: governorate.area,
          population: 0, // Not used in calculation
          density: 0, // Not used in calculation
          unemploymentRate: 0, // Not used in calculation
          water: 0, // Not used in calculation
        }
      : null,
  );

  const demographicInformation: {
    title: string;
    value: ReactNode;
    icon: LucidIconKey;
  }[] = useMemo(() => {
    if (!governorate) {
      return [];
    }

    // Format area with km²
    const formattedArea = governorate.area
      ? `${governorate.area.toLocaleString("en-US")} ${locale.web.landingPage.populationClock.populationData.units.km2}`
      : "-";

    // Format population
    const formattedPopulation = governoratePopulation
      ? `${governoratePopulation.toLocaleString("en-US")} ${locale.web.landingPage.populationClock.populationData.units.people}`
      : "-";

    return [
      {
        title: gov.totalArea,
        value: formattedArea,
        icon: "map-pin",
      },
      {
        title: gov.neighboringGovernorates,
        value: (
          <menu className="flex gap-1 flex-wrap">
            {governorate?.nearest_governorates &&
            governorate?.nearest_governorates?.length > 0 ? (
              governorate.nearest_governorates.map((neighbor, index) => (
                <Fragment key={neighbor.id}>
                  <MultilingualLink
                    href={WebRoutes.GOV_PAGE.replace("GOV_ID", neighbor.code)}
                    lang={lang}
                    className="w-fit inline-block underline"
                  >
                    <p>{localize({ lang, object: neighbor, key: "name" })}</p>
                  </MultilingualLink>
                  {index !==
                    (governorate?.nearest_governorates?.length || 0) - 1 && (
                    <span>,</span>
                  )}
                </Fragment>
              ))
            ) : (
              <p>-</p>
            )}
          </menu>
        ),
        icon: "globe",
      },
      {
        title: gov.mainWards,
        value: (
          <menu className="flex gap-1 flex-wrap">
            {governorate?.districts && governorate?.districts?.length > 0 ? (
              governorate.districts.map((district, index) => (
                <Fragment key={district.id}>
                  <p>{localize({ lang, object: district, key: "name" })}</p>
                  {index !== (governorate?.districts?.length || 0) - 1 && (
                    <span>,</span>
                  )}
                </Fragment>
              ))
            ) : (
              <p>-</p>
            )}
          </menu>
        ),
        icon: "map",
      },
      {
        title: gov.population,
        value: formattedPopulation,
        icon: "users",
      },
    ];
  }, [governorate, governoratePopulation, lang, locale, gov]);

  if (isLoading) {
    return (
      <Card className={cn("size-full", className)}>
        <CardHeader className="text-xl font-bold p-5 text-primary">
          {gov.demographicInformation}
        </CardHeader>
        <CardBody className="flex items-center justify-center p-5">
          <Spinner size="lg" />
        </CardBody>
      </Card>
    );
  }

  if (isError || !governorate) {
    return (
      <Card className={cn("size-full", className)}>
        <CardHeader className="text-xl font-bold p-5 text-primary">
          {gov.demographicInformation}
        </CardHeader>
        <CardBody className="p-5">
          <p className="text-center text-gray-500">
            {isError
              ? "Failed to load governorate data"
              : "No governorate data available"}
          </p>
        </CardBody>
      </Card>
    );
  }

  return (
    <Card className={cn("size-full", className)}>
      <CardHeader className="text-xl font-bold p-5 text-primary">
        {gov.demographicInformation}
      </CardHeader>

      <CardBody className="grid grid-cols-2 gap-4 p-5">
        {demographicInformation.map(({ title, value, icon }) => {
          const LucidIcon = getLucideIconComponent(icon);

          return (
            <div
              key={title}
              className="flex flex-col gap-2 p-2 border border-gray-300 rounded-2xl"
            >
              <div className="flex items-center gap-2">
                {LucidIcon && (
                  <LucidIcon className="size-7 text-orange-1 bg-orange-1/10 rounded-full p-1.5" />
                )}
                <p className="text-lg font-bold text-start">{title}</p>
              </div>

              <div className="text-start text-gray-500">{value}</div>
            </div>
          );
        })}
      </CardBody>
    </Card>
  );
}
