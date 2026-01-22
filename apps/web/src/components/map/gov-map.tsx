"use client";

import { useJordanMapHelper } from "@/hooks";
import { useMapStore } from "@/stores/map-store";
import { MapProps } from "@/types";
import { Spinner } from "@heroui/react";
import { GOVERNORATE } from "@workspace/constants";
import { CityCode } from "@workspace/types";
import { useParams } from "next/navigation";
import React from "react";

export function GovMap({ className = "", ...props }: MapProps) {
  const { id } = useParams();
  const { selectedDistrictId, setSelectedDistrictId } = useMapStore();

  const { mapReady, mapContainer, theme } = useJordanMapHelper({
    onSegmentClick: (isoCode: CityCode) => {
      setSelectedDistrictId(isoCode);
    },
    selectedSegmentId: selectedDistrictId,
    geoJsonBorderedPaths: [`/data/${id}.json`],
    geoJsonFillColor: "#AF999530",
    zoom: GOVERNORATE[id as CityCode]?.zoom,
    center: GOVERNORATE[id as CityCode]?.coords,
    ...props,
  });

  return (
    <div className="relative w-full min-h-[35vh] flex flex-col justify-center items-center m-auto">
      {!mapReady && <Spinner size="lg" />}

      <div
        ref={mapContainer}
        className={className}
        style={{
          height: "100%",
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
