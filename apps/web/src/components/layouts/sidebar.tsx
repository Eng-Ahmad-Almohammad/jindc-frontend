"use client";

import { LogoutButton } from "@/components";
import { useGetTreeRange } from "@/hooks";
import {
  Accordion,
  AccordionItem,
  Button,
  Divider,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  useDisclosure,
} from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";
import { MultilingualLink } from "@workspace/ui";
import { FileText, Menu } from "lucide-react";
import { useSession } from "next-auth/react";
import React, { Fragment } from "react";

export function Sidebar() {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const { isRtl, locale, lang } = useI18n();
  const { data: session, status } = useSession();
  const { data } = useGetTreeRange({ from: 1, to: 2 });
  const { push } = useCustomRouter();
  const isAuthenticated = status === "authenticated" && !!session?.user;

  const topics = (Array.isArray(data?.data) ? data?.data : []) as Topic[];

  const { mainPage } = locale.web.header.sidebar;
  const { empty } = locale.common.global;
  const { statisticalServices, tabs } = locale.web.landingPage;

  const statisticalDataContent = [
    {
      name: statisticalServices.AccountChangeService,
      link: WebRoutes.TRANSFER_TO_RESEARCHER_PAGE,
    },
    {
      name: statisticalServices.StatisticalDataRequestServices,
      link: WebRoutes.STATISTICAL_DATA_REQUEST_PAGE,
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
        <DrawerContent className="text-black py-5 px-3 dark:text-white">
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
                {topics?.map(
                  ({ id: topicId, sections, children_hierarchy, ...topic }) => {
                    const sectionsList = sections || children_hierarchy || [];
                    const isSectionsEmpty = sectionsList?.length === 0;

                    const topicName =
                      localize({ object: topic, lang, key: "name" }) || "";

                    return (
                      <AccordionItem
                        key={topicId}
                        textValue={topicName}
                        title={
                          <MultilingualLink
                            lang={lang}
                            href={WebRoutes.TOPIC_PAGE.replace(
                              "TOPIC_ID",
                              topicId as string,
                            )}
                            className="font-bold hover:bg-white/80 transition-colors rounded px-2 py-1 -mx-2 -my-1 inline-block"
                            onClick={onClose}
                          >
                            {topicName}
                          </MultilingualLink>
                        }
                      >
                        <div className="flex flex-col gap-2 py-2">
                          {!isSectionsEmpty &&
                            sectionsList?.map(
                              ({ id: sectionId, ...section }) => (
                                <MultilingualLink
                                  lang={lang}
                                  key={sectionId}
                                  href={WebRoutes.SECTION_PAGE.replace(
                                    "SECTION_ID",
                                    sectionId as string,
                                  ).replace("TOPIC_ID", topicId as string)}
                                  className="hover:bg-white/80 transition-colors rounded px-2 py-1 -mx-2 -my-1 inline-block opacity-80"
                                  onClick={onClose}
                                >
                                  {localize({
                                    object: section,
                                    lang,
                                    key: "name",
                                  })}
                                </MultilingualLink>
                              ),
                            )}

                          {isSectionsEmpty && (
                            <span className="text-sm text-gray-500 py-2">
                              {empty?.sections}
                            </span>
                          )}
                        </div>
                      </AccordionItem>
                    );
                  },
                )}
              </Accordion>
            </DrawerBody>
            <DrawerFooter>
              <div className="flex flex-col gap-2 w-full">
                <Divider />
                <Accordion
                  itemClasses={{
                    trigger: "py-1",
                  }}
                >
                  <AccordionItem
                    title={
                      <span className="font-bold  inline-block cursor-pointer">
                        {tabs.statisticalServices}
                      </span>
                    }
                  >
                    {statisticalDataContent?.map(({ name, link }) => (
                      <MultilingualLink
                        key={name}
                        lang={lang}
                        href={link}
                        className="font-bold hover:bg-white/80 transition-colors rounded px-2 py-2 -mx-2 -my-1 inline-block"
                        onClick={(event) => {
                          if (!isAuthenticated) {
                            event.preventDefault();
                            push({ href: WebRoutes.LOGIN_PAGE });
                            return;
                          }
                          onClose();
                        }}
                      >
                        <span className="text-sm text-gray-500 dark:text-white py-2">
                          {name}
                        </span>
                      </MultilingualLink>
                    ))}
                  </AccordionItem>
                </Accordion>
                <Divider />
                <MultilingualLink
                  lang={lang}
                  href="https://dos-yearbook.netlify.app/"
                  isExternal={true}
                  className="font-bold px-2  inline-block cursor-pointer"
                  onClick={onClose}
                >
                  {locale.web.landingPage.maps.statisticalBook}
                </MultilingualLink>
                <Divider />
                <MultilingualLink
                  lang={lang}
                  href={WebRoutes.SEND_NOTES_PAGE}
                  className="font-bold px-2  inline-block cursor-pointer"
                  onClick={onClose}
                >
                  {locale.common.global.sidebar.sendNote}
                </MultilingualLink>

                {isAuthenticated && (
                  <>
                    <Divider />
                    <MultilingualLink
                      lang={lang}
                      href={WebRoutes.PROFILE_MY_APPLICATIONS_PAGE}
                      className="font-bold px-2 flex items-center gap-2 cursor-pointer"
                      onClick={onClose}
                    >
                      <FileText className="size-4" />
                      {locale.web.header.sidebar.myApplications}
                    </MultilingualLink>
                  </>
                )}

                <Divider />

                <LogoutButton onAfterLogout={onClose} />
              </div>
            </DrawerFooter>
          </>
        </DrawerContent>
      </Drawer>
    </Fragment>
  );
}
