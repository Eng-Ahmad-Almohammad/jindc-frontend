"use client";

import { Tab, Tabs } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter, useWindowSize } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { usePathname } from "next/navigation";
import React, { useMemo } from "react";

export function FooterHero() {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { isSmallDevice } = useWindowSize();
  const pathname = usePathname();

  const { tools, policies, contactUs, contacts } = locale.user.footer;

  const tabs = [
    {
      key: UserRoutes.FOOTER_TOOLS_PAGE,
      title: tools,
    },
    {
      key: UserRoutes.FOOTER_POLICIES_PAGE,
      title: policies,
    },
    {
      key: UserRoutes.FOOTER_CONTACT_US_PAGE,
      title: contactUs,
    },
    {
      key: UserRoutes.FOOTER_CONTACTS_PAGE,
      title: contacts,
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
    return UserRoutes.FOOTER_TOOLS_PAGE;
  }, [pathname]);

  return (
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
  );
}
