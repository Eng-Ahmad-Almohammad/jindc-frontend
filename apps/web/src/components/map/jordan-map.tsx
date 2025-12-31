"use client";

import { useJordanMapHelper } from "@/hooks";
import { MapProps } from "@/types";
import { Spinner } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import React from "react";

export function JordanMap({ className = "", ...props }: MapProps) {
  const { push } = useCustomRouter();

  const { mapReady, mapContainer, theme } = useJordanMapHelper({
    onGovernorateClick: (isoCode: string) => {
      push({
        href: WebRoutes.CITY_PAGE?.replace("CITY_ID", isoCode),
      });
    },
    geoJsonPaths: [
      "/data/JO-AJ.json",
      "/data/JO-AM.json",
      "/data/JO-AQ.json",
      "/data/JO-AT.json",
      "/data/JO-AZ.json",
      "/data/JO-BA.json",
      "/data/JO-IR.json",
      "/data/JO-JA.json",
      "/data/JO-KA.json",
      "/data/JO-MA.json",
      "/data/JO-MD.json",
      "/data/JO-MN.json",
    ],
    geoJsonBorderedPaths: ["/data/governorates.json"],
    ...props,
  });

  return (
    <div className="relative w-full min-h-[65vh] flex flex-col justify-center items-center p-5">
      {!mapReady && <Spinner size="lg" className="" />}

      <div
        ref={mapContainer}
        className={className}
        style={{
          height: "60vh",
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
