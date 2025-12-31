"use client";

import { useJordanMapHelper } from "@/hooks";
import { JordanMapProps } from "@/types";
import { Spinner } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import React from "react";

export function JordanMap({ className = "", ...props }: JordanMapProps) {
  const { push } = useCustomRouter();

  const { mapReady, mapContainer, theme } = useJordanMapHelper({
    onGovernorateClick: (isoCode: string) => {
      push({
        href: WebRoutes.CITY_PAGE?.replace("CITY_ID", isoCode),
      });
    },
    ...props,
  });

  return (
    <div className="relative w-full min-h-[65vh] flex flex-col justify-center items-center p-5">
      {!mapReady && <Spinner size="lg" />}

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
