"use client";

import { useGetCurrentCitizenProfile, useGetInstructions } from "@/hooks";
import { Skeleton } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { MultilingualLink } from "@workspace/ui";
import { useSession } from "next-auth/react";
import React, { useMemo } from "react";

type Tool = {
  key: string;
  value: string | null | undefined;
  href: WebRoutes | null | undefined;
  requiresAuth?: boolean;
  service?: string;
};

export function ToolsSection() {
  const { locale, lang } = useI18n();
  const { data: session, status } = useSession();
  const { push } = useCustomRouter();
  const isAuthenticated = status === "authenticated" && !!session?.user;

  const {
    toolsAndServices,
    faq,
    assistance,
    statisticalCalendar,
    sendNotes,
    transToSearch,
    serviceDataRequest,
  } = locale.web.footer;

  const { data: instructions, isPending: isInstructionsPending } =
    useGetInstructions();
  const { data: profileData } = useGetCurrentCitizenProfile();
  const isResearcher = profileData?.data?.is_researcher === true;

  const tools = useMemo(() => {
    const array: Tool[] = [];

    const instructionsItems = (instructions?.data || []).map(
      ({ id, service }) =>
        ({
          key: id,
          value:
            {
              transfer_to_researcher: transToSearch,
              statistical_data_request: serviceDataRequest,
            }[service] || "",
          href:
            {
              transfer_to_researcher: WebRoutes.TRANSFER_TO_RESEARCHER_PAGE,
              statistical_data_request: WebRoutes.STATISTICAL_DATA_REQUEST_PAGE,
            }[service] || WebRoutes.UNDER_PROCESS_PAGE,
          requiresAuth: true,
          service,
        }) as Tool,
    );

    const helpCenterItem = {
      key: "helpCenter",
      value: assistance,
      href: WebRoutes.ASSISTANCE_PAGE,
    };

    const faqItem = {
      key: "faq",
      value: faq,
      href: WebRoutes.FAQ_PAGE,
    } as Tool;

    const sendNotesItem = {
      key: "sendNotes",
      value: sendNotes,
      href: WebRoutes.SEND_NOTES_PAGE,
    } as Tool;

    const calendarItem = {
      key: "calendar",
      value: statisticalCalendar,
      href: WebRoutes.STATISTICAL_CALENDAR_PAGE,
    } as Tool;

    array.push(
      ...instructionsItems,
      helpCenterItem,
      faqItem,
      calendarItem,
      sendNotesItem,
    );

    return array;
  }, [
    instructions?.data,
    assistance,
    faq,
    sendNotes,
    statisticalCalendar,
    transToSearch,
    serviceDataRequest,
  ]);

  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-base font-bold mb-4 pb-2 border-b border-white/50">
        {toolsAndServices}
      </h4>

      <ul className="flex flex-col gap-2">
        {isInstructionsPending && (
          <>
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton
                key={index}
                className="h-4 w-full bg-white/20 opacity-50 rounded-md"
              />
            ))}
          </>
        )}

        {tools?.map(({ key, value, href, requiresAuth, service }) => {
          const isTransferToResearcherDisabled =
            service === "transfer_to_researcher" && isResearcher;

          return (
            <li key={key}>
              {href && !isTransferToResearcherDisabled ? (
                <MultilingualLink
                  lang={lang}
                  href={href || WebRoutes.HOME_PAGE}
                  className="text-white font-light text-md hover:text-gray-300 transition-colors"
                  onClick={(event) => {
                    if (requiresAuth && !isAuthenticated) {
                      event.preventDefault();
                      push({ href: WebRoutes.LOGIN_PAGE });
                    }
                  }}
                >
                  {value}
                </MultilingualLink>
              ) : (
                <span
                  className={
                    isTransferToResearcherDisabled
                      ? "text-white/50 font-light text-md cursor-not-allowed"
                      : "text-white font-light text-md"
                  }
                >
                  {value}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
