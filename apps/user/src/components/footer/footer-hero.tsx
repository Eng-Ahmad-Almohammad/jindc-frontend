"use client";

import { Divider, Tab, Tabs } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter, useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";
import { usePathname } from "next/navigation";
import React, { useMemo } from "react";

export function FooterHero() {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { isSmallDevice } = useWindowSize();
  const pathname = usePathname();

  const { tools, policies, contactUs, contacts, assistant } =
    locale.user.footer;
  const { home } = locale.common.global.breadcrumbs;
  const { routes } = locale.user.home;

  const tabs = useMemo(
    () => [
      {
        key: UserRoutes.FOOTER_TOOLS_PAGE,
        title: tools,
      },
      {
        key: UserRoutes.FOOTER_POLICIES_PAGE,
        title: policies,
        isVisible: true,
      },
      {
        key: UserRoutes.FOOTER_CONTACT_US_PAGE,
        title: contactUs,
      },
      {
        key: UserRoutes.FOOTER_CONTACTS_PAGE,
        title: contacts,
      },
      {
        key: UserRoutes.FOOTER_ASSISTANT_PAGE,
        title: assistant,
      },
    ],
    [tools, policies, contactUs, contacts, assistant],
  );

  const crumbs = [
    {
      route: UserRoutes.HOME_PAGE,
      title: home,
    },
    {
      route: UserRoutes.FOOTER_TOOLS_PAGE,
      title: routes?.footerConfig,
    },
  ];

  const selectedKey = useMemo(() => {
    if (pathname?.includes(UserRoutes.FOOTER_POLICIES_PAGE)) {
      return UserRoutes.FOOTER_POLICIES_PAGE;
    }
    if (pathname?.includes(UserRoutes.FOOTER_CONTACT_US_PAGE)) {
      return UserRoutes.FOOTER_CONTACT_US_PAGE;
    }
    if (pathname?.includes(UserRoutes.FOOTER_CONTACTS_PAGE)) {
      return UserRoutes.FOOTER_CONTACTS_PAGE;
    }
    if (pathname?.includes(UserRoutes.FOOTER_ASSISTANT_PAGE)) {
      return UserRoutes.FOOTER_ASSISTANT_PAGE;
    }
    return UserRoutes.FOOTER_TOOLS_PAGE;
  }, [pathname]);

  return (
    <section className="w-full flex flex-col gap-2">
      <BreadcrumbsComponent crumbs={crumbs} />

      <Divider />

      <Tabs
        color="primary"
        variant="underlined"
        size="lg"
        className="my-3"
        isVertical={isSmallDevice}
        selectedKey={selectedKey}
        onSelectionChange={(key) => {
          push({
            href: key as string,
          });
        }}
      >
        {tabs?.map((item) => (
          <Tab key={item?.key} title={item?.title} className="font-bold" />
        ))}
      </Tabs>
    </section>
  );
}
