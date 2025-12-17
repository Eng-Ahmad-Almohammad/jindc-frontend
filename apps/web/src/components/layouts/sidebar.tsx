"use client";

import {
  Button,
  Divider,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  useDisclosure,
} from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Menu } from "lucide-react";
import React, { Fragment } from "react";

export function Sidebar() {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const { isRtl, locale } = useI18n();

  const { mainPage } = locale.web.header.sidebar;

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
        <DrawerContent className="text-black p-5">
          <>
            <DrawerHeader>
              <h2 className="font-bold">{mainPage}</h2>
            </DrawerHeader>

            <Divider />

            <DrawerBody></DrawerBody>
          </>
        </DrawerContent>
      </Drawer>
    </Fragment>
  );
}
