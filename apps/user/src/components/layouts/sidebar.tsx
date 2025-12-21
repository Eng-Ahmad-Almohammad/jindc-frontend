"use client";

import {
  Button,
  Drawer,
  DrawerBody,
  DrawerContent,
  useDisclosure,
} from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { MultilingualLink, cn } from "@workspace/ui";
import { LayoutDashboard, Menu } from "lucide-react";
import React, { Fragment, ReactNode } from "react";

export function Sidebar() {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const { isRtl, lang, locale } = useI18n();

  const { charts, clock, dashboards, kpis, tables, topics } =
    locale.user.header;

  const iconsClassName = "size-5";

  const routes: {
    label: string;
    href: string;
    icon: ReactNode;
  }[] = [
    {
      label: dashboards,
      href: UserRoutes.DASHBOARDS_PAGE,
      icon: <LayoutDashboard className={iconsClassName} />,
    },
    {
      label: charts,
      href: UserRoutes.CHARTS_PAGE,
      icon: <LayoutDashboard className={iconsClassName} />,
    },
    {
      label: clock,
      href: UserRoutes.CLOCK_PAGE,
      icon: <LayoutDashboard className={iconsClassName} />,
    },
    {
      label: kpis,
      href: UserRoutes.KPIS_PAGE,
      icon: <LayoutDashboard className={iconsClassName} />,
    },
    {
      label: tables,
      href: UserRoutes.TABLES_PAGE,
      icon: <LayoutDashboard className={iconsClassName} />,
    },
    {
      label: topics,
      href: UserRoutes.TOPICS_PAGE,
      icon: <LayoutDashboard className={iconsClassName} />,
    },
  ];

  return (
    <Fragment>
      <Button
        variant="light"
        startContent={<Menu className="size-5" />}
        size="sm"
        isIconOnly
        onPress={onOpen}
      />

      <Drawer
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        onClose={onClose}
        size="sm"
        placement={isRtl ? "right" : "left"}
      >
        <DrawerContent className="text-black p-0 pt-10">
          <>
            <DrawerBody className="p-0 flex flex-col gap-0">
              {routes?.map(({ href, icon, label }) => (
                <MultilingualLink
                  lang={lang}
                  href={href}
                  key={href}
                  className={cn(
                    "flex items-center gap-2 py-3 px-4 transition cursor-pointer",
                    "hover:bg-green-1 hover:text-white",
                  )}
                >
                  {icon}
                  <p>{label}</p>
                </MultilingualLink>
              ))}
            </DrawerBody>
          </>
        </DrawerContent>
      </Drawer>
    </Fragment>
  );
}
