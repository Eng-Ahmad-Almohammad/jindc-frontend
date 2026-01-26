"use client";

import { useJordanMapHelper } from "@/hooks";
import { useMapStore } from "@/stores";
import { MapProps } from "@/types";
import { Spinner } from "@heroui/react";
import { CityCode } from "@workspace/types";
import { useTheme } from "next-themes";
import Image from "next/image";
import React from "react";

export function JordanMap({ className = "", ...props }: MapProps) {
  const { selectedGovernorateId, setSelectedGovernorateId } = useMapStore();
  const { theme: themeColor } = useTheme();
  const isDark = themeColor === "dark";

  const { mapReady, mapContainer, theme, overlayImage } = useJordanMapHelper({
    onSegmentClick: (isoCode: CityCode) => {
      setSelectedGovernorateId(isoCode);
    },
    selectedSegmentId: selectedGovernorateId,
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
    overlayImage: {
      src: isDark ? "/map/compass-dark.png" : "/map/compass.png",
      alt: "Compass",
      width: 150,
      height: 150,
    },
    ...props,
  });

  return (
    <div className="relative w-full  flex flex-col justify-center items-center p-5">
      {!mapReady && <Spinner size="lg" className="" />}

      <div
        ref={mapContainer}
        className={className}
        style={{
          height: "500px",
          width: "100%",
          visibility: mapReady ? "visible" : "hidden",
          opacity: mapReady ? 1 : 0,
          transition: "opacity 0.5s ease-in-out",
          backgroundColor: theme.background,
        }}
      />

      {mapReady && overlayImage && (
        <div className="absolute bottom-8 right-8 pointer-events-none">
          <Image
            src={overlayImage.src}
            alt={overlayImage.alt || "Map overlay"}
            width={overlayImage.width || 60}
            height={overlayImage.height || 60}
            className="object-contain"
          />
        </div>
      )}
    </div>
  );
}
