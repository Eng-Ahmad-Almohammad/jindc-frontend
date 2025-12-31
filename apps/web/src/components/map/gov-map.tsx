"use client";

import { GOVERNORATE } from "@/constants";
import { useJordanMapHelper } from "@/hooks";
import { CityCode, MapProps } from "@/types";
import { Spinner } from "@heroui/react";
import { useParams } from "next/navigation";
import React from "react";

export function GovMap({ className = "", ...props }: MapProps) {
  const { id } = useParams();

  const { mapReady, mapContainer, theme } = useJordanMapHelper({
    geoJsonBorderedPaths: [`/data/${id}.json`],
    geoJsonFillColor: "#AF999530",
    zoom: GOVERNORATE[id as CityCode]?.zoom,
    center: GOVERNORATE[id as CityCode]?.coords,
    ...props,
  });

  return (
    <div className="relative w-full min-h-[35vh] flex flex-col justify-center items-center p-5">
      {!mapReady && <Spinner size="lg" className="" />}

      <div
        ref={mapContainer}
        className={className}
        style={{
          height: "30vh",
          width: "100%",
          visibility: mapReady ? "visible" : "hidden",
          opacity: mapReady ? 1 : 0,
          transition: "opacity 0.5s ease-in-out",
          backgroundColor: theme.background,
        }}
      />
    </div>
  );
}
