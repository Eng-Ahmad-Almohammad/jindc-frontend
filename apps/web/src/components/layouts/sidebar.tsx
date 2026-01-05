"use client";

import { useGetTreeRange } from "@/hooks";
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
import { Topic } from "@workspace/types";
import { Menu } from "lucide-react";
import Link from "next/link";
import React, { Fragment } from "react";

export function Sidebar() {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const { isRtl, locale, lang } = useI18n();
  const { data } = useGetTreeRange({ from: 1, to: 2 });

  // Ensure data is an array and filter to only Topic types
  const topics = Array.isArray(data) ? (data as Topic[]) : [];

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
                {topics.map(
                  ({ id, sections, children_hierarchy, ...topic }) => {
                    const topicId = id;
                    // Use sections from API response, fallback to children_hierarchy for backward compatibility
                    const sectionsList = sections || children_hierarchy || [];

                    const topicName =
                      localize({ object: topic, lang, key: "name" }) || "";
                    return (
                      <AccordionItem
                        key={id}
                        textValue={topicName}
                        title={
                          <h3 className="font-bold">
                            <Link
                              href={`/${lang}/topic/${topicId}`}
                              className="hover:bg-white/80 transition-colors rounded px-2 py-1 -mx-2 -my-1 inline-block"
                              onClick={onClose}
                            >
                              {topicName}
                            </Link>
                          </h3>
                        }
                      >
                        <div className="flex flex-col gap-2 py-2">
                          {sectionsList.length > 0 ? (
                            sectionsList.map(
                              ({ id: sectionId, ...section }) => {
                                const sectionName = localize({
                                  object: section,
                                  lang,
                                  key: "name",
                                });
                                return (
                                  <Link
                                    key={sectionId}
                                    href={`/${lang}/topic/${topicId}/${sectionId}`}
                                    className="hover:bg-white/80 transition-colors rounded px-2 py-1 -mx-2 -my-1 inline-block opacity-80"
                                    onClick={onClose}
                                  >
                                    {sectionName}
                                  </Link>
                                );
                              },
                            )
                          ) : (
                            <span className="text-sm text-gray-500 py-2">
                              No sections available
                            </span>
                          )}
                        </div>
                      </AccordionItem>
                    );
                  },
                )}
              </Accordion>
            </DrawerBody>
          </>
        </DrawerContent>
      </Drawer>
    </Fragment>
  );
}
