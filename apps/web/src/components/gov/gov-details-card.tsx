"use client";

import {
  governorateMainWardsMapping,
  governorateNeighborsMapping,
} from "@/constants";
import { CityCode } from "@/types";
import { Card, CardBody, CardHeader, cn } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { LucidIconKey, MultilingualLink } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { useParams } from "next/navigation";
import React, { Fragment, ReactNode } from "react";

export function GovDetailsCard({ className }: { className?: string }) {
  const { locale, lang } = useI18n();
  const { id } = useParams();

  const { gov } = locale.web;

  const demographicInformation: {
    title: string;
    value: ReactNode;
    icon: LucidIconKey;
  }[] = [
    {
      title: gov.totalArea,
      value: "32,832 كم²",
      icon: "map-pin",
    },
    {
      title: gov.neighboringGovernorates,
      value: (
        <menu className="flex gap-1 flex-wrap">
          {governorateNeighborsMapping[id as CityCode]?.map(
            (governorate, index) => (
              <Fragment key={governorate.ar + governorate.en}>
                <MultilingualLink
                  key={governorate.ar + governorate.en}
                  href={WebRoutes.GOV_PAGE.replace("GOV_ID", governorate.code)}
                  lang={lang}
                  className="w-fit inline-block underline"
                >
                  <p>{governorate[lang]}</p>
                </MultilingualLink>

                {index !==
                  governorateNeighborsMapping[id as CityCode]?.length - 1 && (
                  <span>,</span>
                )}
              </Fragment>
            ),
          )}
        </menu>
      ),
      icon: "globe",
    },
    {
      title: gov.mainWards,
      value: (
        <menu className="flex gap-1 flex-wrap">
          {governorateMainWardsMapping[id as CityCode]?.map(
            (governorate, index) => (
              <Fragment key={governorate.ar + governorate.en}>
                <p>{governorate[lang]}</p>

                {index !==
                  governorateMainWardsMapping[id as CityCode]?.length - 1 && (
                  <span>,</span>
                )}
              </Fragment>
            ),
          )}
        </menu>
      ),
      icon: "map",
    },
    {
      title: gov.population,
      value: "32,832 نسمة",
      icon: "users",
    },
  ];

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

              <p className="text-start text-gray-500">{value}</p>
            </div>
          );
        })}
      </CardBody>
    </Card>
  );
}
