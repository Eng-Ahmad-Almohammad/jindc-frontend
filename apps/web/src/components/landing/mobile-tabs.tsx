"use client";

import { tabsKeys, tabsMapping } from "@/constants";
import { TabKey } from "@/types";
import { Select, SelectItem } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import React, { useState } from "react";

export function MobileTabs() {
  const [selectedKey, setSelectedKey] = useState<TabKey>("main");
  const { locale } = useI18n();
  const { tabs } = locale.web.landingPage;

  return (
    <Select
      selectedKeys={selectedKey ? [selectedKey] : []}
      radius="none"
      onSelectionChange={(keys) => setSelectedKey(keys?.anchorKey as TabKey)}
      classNames={{
        base: "h-full",
        trigger: cn(
          "flex md:hidden transition text-white",
          tabsMapping[selectedKey as TabKey],
        ),
        innerWrapper: "!text-white",
      }}
    >
      {tabsKeys.map((key) => (
        <SelectItem key={key}>{tabs[key]}</SelectItem>
      ))}
    </Select>
  );
}
