"use client";

import { FlexmonsterThemeLoader } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { useGetFlexmonsterDataset } from "@/hooks";
import { Skeleton } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { useTheme } from "next-themes";
import dynamic from "next/dynamic";
import { useParams } from "next/navigation";
import React from "react";

const FlexmonsterWrapper = dynamic(() => import("./flexmonster-wrapper"), {
  ssr: false,
  loading: () => <p>Loading Flexmonster...</p>,
});

export function FlexmonsterViewer() {
  const { flexmonsterId } = useParams<{ flexmonsterId: string }>();
  const { theme } = useTheme();
  const { lang } = useI18n();

  const { data, isLoading } = useGetFlexmonsterDataset({
    BASE_BACKEND_API: BASE_BACKEND_API,
    datasetId: flexmonsterId,
  });
  if (isLoading) {
    return (
      <div dir="ltr" className="w-full m-auto h-[800px]">
        <Skeleton className="w-full h-full rounded-md" />
      </div>
    );
  }

  function customizeToolbar(toolbar: { getTabs: () => Array<{ id: string }> }) {
    const filteredTabs = toolbar.getTabs();
    toolbar.getTabs = () =>
      filteredTabs.filter(
        (tab) => tab.id !== "fm-tab-connect" && tab.id !== "fm-tab-open",
      );
    return filteredTabs;
  }

  return (
    <div
      dir="ltr"
      className="w-full m-auto px-5 bg-white rounded-2xl dark:bg-dark-gray "
      style={{
        boxShadow: "0 0px 24px 9px rgba(0, 0, 0, 0.1)",
      }}
    >
      <FlexmonsterThemeLoader theme={theme as "light" | "dark"}>
        <FlexmonsterWrapper
          key={theme}
          toolbar={true}
          licenseKey={[
            "Z7YC-XJ134E-313O2O-4P6N2D-4O044S-146235-5K0C71-58490L-263I4A-3N1W21",
            "Z7LG-XH550K-306M5G-0Z1J40-2L6N6T-535P33-380N17-450N51-2J321N-2L42",
          ]}
          global={{
            localization:
              lang === "ar" ? "/flexmonster-ar.json" : "/flexmonster-en.json",
          }}
          report={{
            dataSource: {
              type: "json",
              data: data?.data as object[] | undefined,
              // type: "json",
              // filename:
              //   "https://cdn.flexmonster.com/data/retail-data-2024.json",
            },
            options: {
              grid: {
                type: "flat",
              },
            },
          }}
          width="100%"
          height="1000"
          beforetoolbarcreated={customizeToolbar}
        />
      </FlexmonsterThemeLoader>
    </div>
  );
}
