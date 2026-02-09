"use client";

import { isAuthorized } from "@/auth";
import { useAuthStore } from "@/stores";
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
  const { permissionsMatrix } = useAuthStore();

  const { tools, policies, contactUs, contacts, assistant } =
    locale.user.footer;
  const { home } = locale.common.global.breadcrumbs;
  const { routes } = locale.user.home;

  const {
    canEditContactUs,
    canEditServiceInstructions,
    canEditSocialMedia,
    canEditRightToInformation,
    canEditFaq,
  } = useMemo(
    () => ({
      canEditContactUs: isAuthorized({
        permissions: ["cms.contactus.write_contactus"],
        permissionsMatrix,
      }),
      canEditServiceInstructions: isAuthorized({
        permissions: ["cms.serviceinstruction.write_serviceinstruction"],
        permissionsMatrix,
      }),
      canEditSocialMedia: isAuthorized({
        permissions: ["cms.socialmedia.write_socialmedia"],
        permissionsMatrix,
      }),
      canEditRightToInformation: isAuthorized({
        permissions: [
          "cms.righttoaccessinformation.write_righttoaccessinformation",
        ],
        permissionsMatrix,
      }),
      canEditFaq: isAuthorized({
        permissions: ["cms.faq.write_faq"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  const tabs = useMemo(
    () => [
      {
        key: UserRoutes.FOOTER_TOOLS_PAGE,
        title: tools,
        isVisible:
          canEditServiceInstructions || canEditRightToInformation || canEditFaq,
      },
      {
        key: UserRoutes.FOOTER_POLICIES_PAGE,
        title: policies,
        isVisible: true,
      },
      {
        key: UserRoutes.FOOTER_CONTACT_US_PAGE,
        title: contactUs,
        isVisible: canEditContactUs,
      },
      {
        key: UserRoutes.FOOTER_CONTACTS_PAGE,
        title: contacts,
        isVisible: canEditSocialMedia,
      },
      {
        key: UserRoutes.FOOTER_ASSISTANT_PAGE,
        title: assistant,
        isVisible: true,
      },
    ],
    [
      tools,
      canEditServiceInstructions,
      canEditRightToInformation,
      canEditFaq,
      policies,
      contactUs,
      canEditContactUs,
      contacts,
      canEditSocialMedia,
      assistant,
    ],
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
          <Tab
            key={item?.key}
            title={item?.title}
            className="font-bold"
            isDisabled={!item?.isVisible}
          />
        ))}
      </Tabs>
    </section>
  );
}
