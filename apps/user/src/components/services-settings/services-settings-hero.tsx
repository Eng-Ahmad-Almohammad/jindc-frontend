"use client";

import { Tab, Tabs } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter, useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent, HeroCard } from "@workspace/ui";
import { usePathname } from "next/navigation";
import React, { Key, useMemo } from "react";

export function ServicesSettingsHero() {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { isSmallDevice } = useWindowSize();
  const pathname = usePathname();

  const { title, breadcrumbs, tabs } = locale.user.servicesSettings;
  const { home } = locale.common.global.breadcrumbs;

  const tabItems = useMemo(
    () =>
      [
        {
          route: UserRoutes.SERVICES_SETTINGS_DEFAULT_TIMES_PAGE,
          title: tabs.defaultTimes,
        },
        {
          route: UserRoutes.SERVICES_SETTINGS_REOPEN_APPLICATIONS_PAGE,
          title: tabs.reopenApplications,
        },
      ].filter(Boolean) as { route: string; title: string }[],
    [tabs],
  );

  const crumbs = useMemo(
    () => [
      { route: UserRoutes.HOME_PAGE, title: home },
      {
        route: UserRoutes.SERVICES_SETTINGS_DEFAULT_TIMES_PAGE,
        title: breadcrumbs.servicesSettings,
      },
    ],
    [breadcrumbs, home],
  );

  const selectedKey = useMemo(() => {
    if (
      pathname?.includes(UserRoutes.SERVICES_SETTINGS_REOPEN_APPLICATIONS_PAGE)
    )
      return UserRoutes.SERVICES_SETTINGS_REOPEN_APPLICATIONS_PAGE;

    return UserRoutes.SERVICES_SETTINGS_DEFAULT_TIMES_PAGE;
  }, [pathname]);

  const handleSelectionChange = (key: Key) => {
    push({ href: key as string });
  };

  return (
    <section className="flex flex-col gap-4">
      <BreadcrumbsComponent crumbs={crumbs} />

      <HeroCard>
        <h1 className="text-xl font-bold text-brand-steel">{title}</h1>
      </HeroCard>

      <Tabs
        color="primary"
        variant="underlined"
        className="my-3"
        isVertical={isSmallDevice}
        selectedKey={selectedKey}
        onSelectionChange={handleSelectionChange}
      >
        {tabItems?.map(({ route, title }) => (
          <Tab key={route} title={title} className="font-bold" />
        ))}
      </Tabs>
    </section>
  );
}
