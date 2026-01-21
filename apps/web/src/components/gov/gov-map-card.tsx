"use client";

import { GovMap } from "@/components";
import { Card, CardBody, CardFooter, cn } from "@heroui/react";
import { GOVERNORATE } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { CityCode } from "@workspace/types";
import { useParams } from "next/navigation";
import React from "react";

export function GovMapCard({ className }: { className?: string }) {
  const { locale, lang } = useI18n();
  const { id } = useParams();

  const { gov } = locale.web;

  return (
    <Card
      className={cn(
        "size-full m-auto flex justify-center items-center",
        className,
      )}
    >
      <CardBody>
        <GovMap />
      </CardBody>

      <CardFooter className="justify-center">
        <p className="text-lg flex">
          <span>{gov.governorateBoundaries}</span>
          <span className="ms-2">
            {`(${GOVERNORATE[id as CityCode]?.[lang]})`}
          </span>
        </p>
      </CardFooter>
    </Card>
  );
}
