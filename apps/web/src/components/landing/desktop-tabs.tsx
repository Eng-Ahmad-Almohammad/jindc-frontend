"use client";

import {
  MainTopicsContent,
  MapsContent,
  ModalingContent,
  PlatformContent,
  StatisticalDataContent,
} from "@/components";
import { tabsKeys, tabsMapping } from "@/constants";
import { TabKey } from "@/types";
import { useI18n } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import React, { ReactNode, useState } from "react";

export function DesktopTabs() {
  const [selectedKey, setSelectedKey] = useState<TabKey | null>(null);
  const { locale } = useI18n();
  const { tabs } = locale.web.landingPage;

  const tabsContentMapping: Record<TabKey, ReactNode> = {
    main: <MainTopicsContent />,
    modeling: <ModalingContent />,
    platforms: <PlatformContent />,
    statisticalServices: <StatisticalDataContent />,
    maps: <MapsContent />,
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
            index === 0 && "ltr:rounded-tl-2xl rtl:rounded-tr-2xl",
            index === tabsKeys.length - 1 &&
              "ltr:rounded-tr-2xl rtl:rounded-tl-2xl",
          )}
          onClick={() => setSelectedKey(selectedKey === key ? null : key)}
        >
          {tabs[key as keyof typeof tabs]}
        </div>
      ))}

      <div
        className={cn(
          "absolute w-full z-50 top-full overflow-hidden transition-all",
          selectedKey && tabsMapping[selectedKey],
          selectedKey ? "grid grid-cols-1 max-h-[1000px] p-8" : "max-h-0 p-0",
        )}
      >
        {selectedKey && tabsContentMapping[selectedKey]}
      </div>
    </section>
  );
}
