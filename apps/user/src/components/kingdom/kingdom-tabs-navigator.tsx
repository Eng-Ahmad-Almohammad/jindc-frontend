"use client";

import { isAuthorized } from "@/auth";
import { useAuthStore } from "@/stores";
import { Tab, Tabs } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter, useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { usePathname } from "next/navigation";
import React, { Key, useMemo } from "react";

export function KingdomTabsNavigator() {
  const { locale } = useI18n();
  const { isSmallDevice } = useWindowSize();
  const pathname = usePathname();
  const { push } = useCustomRouter();
  const { permissionsMatrix } = useAuthStore();
  const { sections } = locale.user.kingdom;

  const { canEditGlobalClock } = useMemo(
    () => ({
      canEditGlobalClock: isAuthorized({
        permissions: [
          "config.populationglobalvariables.update_populationglobalvariables",
          "config.populationglobalvariables.create_populationglobalvariables",
        ],
        permissionsMatrix,
        operation: "or",
      }),
    }),
    [permissionsMatrix],
  );

  const tabs = useMemo(() => {
    return [
      {
        route: UserRoutes.KINGDOM_KPIS_PAGE,
        title: sections.kpis,
      },
      {
        route: UserRoutes.KINGDOM_POPULATION_CLOCK_PAGE,
        title: sections.populationClock,
        isDisabled: !canEditGlobalClock,
      },
    ];
  }, [sections, canEditGlobalClock]);

  const selectedKey = useMemo(
    () =>
      [...tabs.slice(1), tabs[0]].find(
        (tab) => tab?.route === pathname?.slice(3),
      )?.route,
    [tabs, pathname],
  );

  const handleSelectionChange = (key: Key) => {
    push({ href: key as string });
  };

  return (
    <Tabs
      color="primary"
      variant="underlined"
      className="my-3"
      isVertical={isSmallDevice}
      selectedKey={selectedKey}
      onSelectionChange={handleSelectionChange}
    >
      {tabs.map(({ route, title, isDisabled }) => (
        <Tab
          key={route}
          title={title}
          className="font-bold"
          isDisabled={isDisabled}
        />
      ))}
    </Tabs>
  );
}
