"use client";

import { LandingHero } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { Accordion, AccordionItem, Skeleton } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useGetFaqs } from "@workspace/hooks";
import { Lang, localize, useI18n } from "@workspace/i18n";
import { Faq } from "@workspace/types";
import { BreadcrumbsComponent } from "@workspace/ui";
import React from "react";

export function FaqPage() {
  const { locale, lang } = useI18n();

  const { data: faqsResponse, isPending } = useGetFaqs({
    BASE_BACKEND_API,
    isPublic: true,
  });

  const faqs = faqsResponse?.data ?? [];
  const isEmpty = !isPending && faqs.length === 0;

  const { home } = locale.common.global.breadcrumbs;
  const { faq } = locale.web.footer;
  const { content: emptyContent } = locale.common.global.empty;

  const crumbs = [
    { route: WebRoutes.HOME_PAGE, title: home },
    { route: WebRoutes.FAQ_PAGE, title: faq },
  ];

  return (
    <div className="flex flex-col">
      <LandingHero hideSearchInput />

      <section className="flex flex-col gap-6 lg:w-[83vw] w-full min-h-screen max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
        <BreadcrumbsComponent crumbs={crumbs} />

        <h1 className="text-2xl font-bold text-foreground">{faq}</h1>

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
          <Accordion variant="bordered">
            {faqs.map((item: Faq) => (
              <AccordionItem
                key={item.id}
                classNames={{
                  trigger: "font-bold",
                }}
                title={localize({
                  lang: lang as Lang,
                  object: item,
                  key: "question",
                })}
              >
                <p className="text-foreground/80 whitespace-pre-wrap">
                  {localize({
                    lang: lang as Lang,
                    object: item,
                    key: "answer",
                  })}
                </p>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </section>
    </div>
  );
}
