"use client";

import {
  MainTopicsContent,
  ModelingContent,
  PlatformContent,
  SelectiveIndicatorsContent,
} from "@/components";
import { tabsKeys, tabsMapping } from "@/constants";
import { TabKey } from "@/types";
import { PortalId, WebRoutes, ZIndexLayer } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { MultilingualLink, Portal, cn } from "@workspace/ui";
import React, { ReactNode, useState } from "react";

export function DesktopTabs() {
  const [selectedKey, setSelectedKey] = useState<TabKey | null>(null);
  const { locale, lang } = useI18n();
  const { tabs } = locale.web.landingPage;
  const { push } = useCustomRouter();

  const tabsContentMapping: Record<TabKey, ReactNode> = {
    main: <MainTopicsContent />,
    modeling: <ModelingContent />,
    platforms: <PlatformContent />,
    // statisticalServices: <StatisticalDataContent />,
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
            // index === tabsKeys.length - 1 &&
            //   "ltr:rounded-tr-2xl rtl:rounded-tl-2xl ",
          )}
          onClick={() => setSelectedKey(selectedKey === key ? null : key)}
        >
          {tabs[key as keyof typeof tabs]}
        </div>
      ))}
      <div
        className={cn(
          "flex items-center p-4 cursor-pointer",
          "transition hover:bg-white/90 text-xl hover:text-gray-8",
          "bg-gray-3",
          "ltr:rounded-tr-2xl rtl:rounded-tl-2xl ",
        )}
        onClick={() => push({ href: WebRoutes.HOME_PAGE })}
      >
        <MultilingualLink
          lang={lang}
          href="https://fsmis.dos.gov.jo/superset/dashboard/f6939a35-1620-4538-81e4-703199797a69/?standalone=1&native_filters_key=OGJ53trHxrtp7nf0DQSI17RQOiJgMMtcL_r9XQ5VQ6mhg2RJa7x8zR4oJjDkkT1G"
          isExternal={true}
          className="hover:underline transition-colors text-white rounded px-2 py-1 -mx-2 -my-1 text-lg"
        >
          {tabs.inistryPlanningIndicators}
        </MultilingualLink>
      </div>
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
