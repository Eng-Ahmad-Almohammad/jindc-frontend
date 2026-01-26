"use client";

import {
  MainTopicsContent,
  ModelingContent,
  PlatformContent,
  SelectiveIndicatorsContent,
  StatisticalDataContent,
} from "@/components";
import { tabsKeys, tabsMapping } from "@/constants";
import { TabKey } from "@/types";
import { PortalId, ZIndexLayer } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Portal, cn } from "@workspace/ui";
import React, { ReactNode, useState } from "react";

export function DesktopTabs() {
  const [selectedKey, setSelectedKey] = useState<TabKey | null>(null);
  const { locale } = useI18n();
  const { tabs } = locale.web.landingPage;

  const tabsContentMapping: Record<TabKey, ReactNode> = {
    main: <MainTopicsContent />,
    modeling: <ModelingContent />,
    platforms: <PlatformContent />,
    statisticalServices: <StatisticalDataContent />,
    selectiveIndicators: <SelectiveIndicatorsContent />,
  };

  return (
    <section className="relative size-full grid-cols-5 hidden md:grid">
      {tabsKeys?.map((key, index) => (
        <div
          key={key}
          className={cn(
            "flex items-center p-4 cursor-pointer",
            "transition hover:bg-white/90 text-xl hover:text-gray-8",
            tabsMapping[key],
            selectedKey === key && "bg-green-1",
            index === 0 && "ltr:rounded-tl-2xl rtl:rounded-tr-2xl",
            index === tabsKeys.length - 1 &&
              "ltr:rounded-tr-2xl rtl:rounded-tl-2xl ",
          )}
          onClick={() => setSelectedKey(selectedKey === key ? null : key)}
        >
          {tabs[key as keyof typeof tabs]}
        </div>
      ))}

      <div
        className={cn(
          "absolute w-full top-full overflow-hidden transition-all",
          selectedKey && "bg-green-1",
          selectedKey ? "grid grid-cols-1 max-h-[1000px] p-8" : "max-h-0 p-0",
        )}
        style={{ zIndex: ZIndexLayer.LAYER_2 }}
      >
        {selectedKey && tabsContentMapping[selectedKey]}
      </div>

      <Portal containerId={PortalId.LANDING_TABS_OVERLAY}>
        {!!selectedKey && (
          <div
            onClick={() => setSelectedKey(null)}
            className="fixed top-0 left-0 w-screen h-screen cursor-pointer"
            style={{ zIndex: ZIndexLayer.LAYER_2 }}
          />
        )}
      </Portal>
    </section>
  );
}
