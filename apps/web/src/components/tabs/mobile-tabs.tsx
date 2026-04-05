"use client";

import { tabsMapping } from "@/constants";
import { TabKey } from "@/types";
import { Select, SelectItem } from "@heroui/react";
import { useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import React, { useMemo, useState } from "react";

export function MobileTabs() {
  const [selectedKey, setSelectedKey] = useState<TabKey>("main");
  const { locale } = useI18n();
  const { isSmallDevice } = useWindowSize();

  const { tabs } = locale.web.landingPage;

  const tabsKeys: TabKey[] = useMemo(() => {
    return [
      "main",
      "modeling",
      "platforms",
      "selectiveIndicators",
      "ministryPlanningIndicators",
    ] as TabKey[];
  }, []);

  if (!isSmallDevice) return null;

  return (
    <Select
      selectedKeys={selectedKey ? [selectedKey] : []}
      radius="none"
      onSelectionChange={(keys) => setSelectedKey(keys?.anchorKey as TabKey)}
      classNames={{
        base: "h-full",
        trigger: cn(
          "flex transition text-white h-full cursor-pointer",
          "md:hidden",
          tabsMapping[selectedKey as TabKey],
        ),
        mainWrapper: "h-full",
      }}
      items={tabsKeys?.map((key) => ({ label: key }))}
      renderValue={(items) => {
        return items.map(({ key }) => (
          <div key={key} className="text-white">
            {tabs[key as TabKey]}
          </div>
        ));
      }}
    >
      {tabsKeys.map((key) => (
        <SelectItem key={key}>{tabs[key]}</SelectItem>
      ))}
    </Select>
  );
}
