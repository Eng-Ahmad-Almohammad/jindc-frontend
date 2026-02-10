"use client";

import { LandingHero } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { Accordion, AccordionItem, Button, Skeleton } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useGetHelpCenter } from "@workspace/hooks";
import { Lang, localize, useI18n } from "@workspace/i18n";
import { HelpCenterCard } from "@workspace/types";
import { BreadcrumbsComponent } from "@workspace/ui";
import { Download } from "lucide-react";
import React from "react";

export function HelpCenterPage() {
  const { locale, lang } = useI18n();

  const { data: helpCenterResponse, isPending } = useGetHelpCenter({
    BASE_BACKEND_API,
    isPublic: true,
  });

  const cards = helpCenterResponse?.data ?? [];
  const isEmpty = !isPending && cards.length === 0;

  const { home } = locale.common.global.breadcrumbs;
  const { assistance, downloadMediaFile } = locale.web.footer;
  const { content: emptyContent } = locale.common.global.empty;

  const crumbs = [
    { route: WebRoutes.HOME_PAGE, title: home },
    { route: WebRoutes.ASSISTANCE_PAGE, title: assistance },
  ];

  return (
    <div className="flex flex-col">
      <LandingHero hideSearchInput />

      <section className="flex flex-col gap-6 lg:w-[83vw] w-full min-h-screen max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
        <BreadcrumbsComponent crumbs={crumbs} />

        <h1 className="text-2xl font-bold text-foreground">{assistance}</h1>

        {isPending && (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full rounded-lg" />
            ))}
          </div>
        )}

        {isEmpty && (
          <p className="my-10 text-center text-gray-500">{emptyContent}</p>
        )}

        {!isPending && !isEmpty && (
          <Accordion variant="splitted">
            {cards?.map((card: HelpCenterCard) => (
              <AccordionItem
                key={card.id}
                classNames={{
                  trigger: "font-bold",
                  content: "p-5",
                }}
                title={localize({
                  lang: lang as Lang,
                  object: card,
                  key: "name",
                })}
              >
                <section className="flex flex-col gap-3">
                  <p className="text-foreground/80 whitespace-pre-wrap">
                    {localize({
                      lang: lang as Lang,
                      object: card,
                      key: "description",
                    })}
                  </p>

                  {card?.media_file && (
                    <div className="flex justify-end">
                      <Button
                        size="sm"
                        variant="ghost"
                        as="a"
                        href={card.media_file}
                        target="_blank"
                        rel="noopener noreferrer"
                        endContent={<Download className="size-4" />}
                      >
                        {downloadMediaFile}
                      </Button>
                    </div>
                  )}
                </section>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </section>
    </div>
  );
}
