"use client";

import { BASE_BACKEND_API } from "@/constants";
import { Skeleton } from "@heroui/react";
import { useGetFlexmonsterDataset } from "@workspace/hooks";
import dynamic from "next/dynamic";
import { useParams } from "next/navigation";
import React from "react";

const FlexmonsterWrapper = dynamic(() => import("./flexmonster-wrapper"), {
  ssr: false,
  loading: () => <p>Loading Flexmonster...</p>,
});

export function FlexmonsterViewer() {
  const { id } = useParams();

  const { data, isLoading } = useGetFlexmonsterDataset({
    BASE_BACKEND_API: BASE_BACKEND_API,
    datasetId: id as string,
  });

  if (isLoading) {
    return (
      <div dir="ltr" className="w-[96%] m-auto h-[800px]">
        <Skeleton className="w-full h-full rounded-md" />
      </div>
    );
  }

  function customizeToolbar(toolbar: { getTabs: () => Array<{ id: string }> }) {
    // Get all tabs
    const tabs = toolbar.getTabs();
    // Filter out unwanted tabs
    const filteredTabs = tabs.filter(
      (tab) => tab.id !== "fm-tab-connect" && tab.id !== "fm-tab-open",
    );
    // Override getTabs to return filtered tabs
    toolbar.getTabs = function () {
      return filteredTabs;
    };
  }

  return (
    <div dir="ltr" className="w-[96%] m-auto">
      <FlexmonsterWrapper
        toolbar={true}
        licenseKey="Z744-XB794Z-6N5N69-3Y5105"
        report={{
          dataSource: {
            type: "json",
            data: data?.data as object[] | undefined,
          },
          options: {
            grid: {
              type: "flat",
            },
          },
        }}
        width="100%"
        height="500"
        beforetoolbarcreated={customizeToolbar}
      />
    </div>
  );
}

// Default export for dynamic imports
export default FlexmonsterViewer;
