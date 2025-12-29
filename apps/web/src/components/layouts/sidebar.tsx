"use client";

import { useGetTopicsTree } from "@/hooks";
import {
  Accordion,
  AccordionItem,
  Button,
  Divider,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  useDisclosure,
} from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { Menu } from "lucide-react";
import Link from "next/link";
import React, { Fragment } from "react";

export function Sidebar() {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const { isRtl, locale, lang } = useI18n();
  const { data } = useGetTopicsTree();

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
        <DrawerContent className="text-black py-5 px-3">
          <>
            <DrawerHeader>
              <h2 className="font-bold">{mainPage}</h2>
            </DrawerHeader>

            <Divider />

            <DrawerBody className="py-0 px-3">
              <Accordion
                variant="light"
                itemClasses={{
                  trigger: "py-2",
                }}
              >
                {(data || [])?.map(({ id, children_hierarchy, ...topic }) => (
                  <AccordionItem
                    key={id}
                    title={
                      <h3 className="font-bold">
                        {localize({ object: topic, lang, key: "name" })}
                      </h3>
                    }
                  >
                    <Accordion
                      variant="light"
                      itemClasses={{
                        trigger: "py-2",
                      }}
                    >
                      {(children_hierarchy || [])?.map(({ id, folders, ...section }) => (
                        <AccordionItem
                          key={id}
                          title={
                            <h4>
                              {localize({ object: section, lang, key: "name" })}
                            </h4>
                          }
                          classNames={{
                            base: (folders || [])?.length > 0 ? "" : "hidden",
                            content: "flex flex-col gap-2",
                          }}
                        >
                          {(folders || [])?.map(({ id, ...folder }) => (
                            <Link key={id} href={"#"} className="ps-3">
                              {localize({ object: folder, lang, key: "name" })}
                            </Link>
                          ))}
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </AccordionItem>
                ))}
              </Accordion>
            </DrawerBody>
          </>
        </DrawerContent>
      </Drawer>
    </Fragment>
  );
}
