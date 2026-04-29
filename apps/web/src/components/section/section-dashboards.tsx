"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useGetSectionDashboards } from "@/hooks";
import { Skeleton, Tooltip } from "@heroui/react";
import { WindowSize, useWindowSize } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import type { Dashboard } from "@workspace/types";
import { EmbedDashboard } from "@workspace/ui";
import { Carousel, CarouselSlide, WebTitle, cn } from "@workspace/ui";
import React, { useEffect, useMemo, useState } from "react";

const visibleSlides: Record<WindowSize, number> = {
  base: 1,
  sm: 2,
  md: 3,
  lg: 4,
  xl: 4,
  "2xl": 5,
};

export function SectionDashboards({ sectionId }: { sectionId: string }) {
  const { locale, lang } = useI18n();
  const { dashboardTitle } = locale.web.section;
  const { data: dashboards, isLoading: dashboardsLoading } =
    useGetSectionDashboards({
      sectionId,
    });

  const { empty } = locale.common.global;
  const { currentScreen } = useWindowSize();

  const items = useMemo(() => dashboards?.data ?? [], [dashboards?.data]);

  const [selectedDashboardId, setSelectedDashboardId] = useState<string | null>(
    null,
  );

  const carouselKey = useMemo(
    () => `${sectionId}|${items.map((d) => d.id).join("|")}`,
    [sectionId, items],
  );

  useEffect(() => {
    setSelectedDashboardId(null);
  }, [sectionId]);

  useEffect(() => {
    if (!items.length) {
      setSelectedDashboardId(null);
      return;
    }

    const hasSelectedDashboard = items.some(
      ({ id }) => id && id === selectedDashboardId,
    );

    if (!hasSelectedDashboard && items[0]?.id) {
      setSelectedDashboardId(items[0].id);
    }
  }, [items, selectedDashboardId]);
  const selectedDashboard = items.find(({ id }) => id === selectedDashboardId) as
    | (Dashboard & {
        providers?: Array<{
          provider?: string;
          language?: string;
          embed_payload?: { html?: string };
        }>;
      })
    | undefined;
  const providers = selectedDashboard?.providers ?? [];
  const preferredLanguages =
    lang === "ar"
      ? ["ar", "arabic"]
      : lang === "en"
        ? ["en", "english"]
        : [lang];
  const flourishProvider =
    providers.find(
      ({ provider, language }) =>
        (provider === "flourish" || provider === "floresh") &&
        !!language &&
        preferredLanguages.includes(language.toLowerCase()),
    ) ??
    providers.find(
      ({ provider, language }) =>
        (provider === "flourish" || provider === "floresh") &&
        language === "multi",
    ) ??
    providers.find(
      ({ provider }) => provider === "flourish" || provider === "floresh",
    );
  const flourishHtml = flourishProvider?.embed_payload?.html?.trim() || "";

  return (
    <div className="bg-gray-4 rounded-lg py-5 w-full dark:bg-transparent">
      <WebTitle title={dashboardTitle} />

      <section className="w-full flex flex-col gap-4">
        {dashboardsLoading && (
          <Skeleton
            className="w-full rounded-2xl"
            style={{ height: "600px" }}
          />
        )}

        {!dashboardsLoading && dashboards?.data?.length === 0 && (
          <p className="mx-auto">{empty?.dashboards}</p>
        )}

        {!dashboardsLoading && items.length > 0 && (
          <>
            <Carousel
              key={carouselKey}
              visibleSlides={visibleSlides[currentScreen]}
              step={1}
              className="w-full py-3"
              selectedKey={selectedDashboardId}
              setSelectedKey={(key) => {
                if (key === null && selectedDashboardId) {
                  return;
                }
                setSelectedDashboardId(key);
              }}
              classNames={{
                innerWrapper: "gap-0",
              }}
            >
              {items.map((dashboard) => (
                <CarouselSlide
                  key={dashboard?.id}
                  id={dashboard?.id || ""}
                  className={cn(
                    "text-black-1 dark:text-gray-2 w-full h-full",
                    "after:absolute after:-bottom-3 after:left-0",
                    "after:h-0.5 after:w-full after:bg-green-2 after:rounded-lg",
                    "after:scale-x-0 after:transition-transform",
                    "before:absolute before:-bottom-3 before:left-0",
                    "before:h-0.5 before:w-full before:bg-gray-12 before:rounded-lg",
                  )}
                  activeClassName={cn(
                    "text-green-2 dark:text-green-2",
                    "after:scale-x-100",
                  )}
                >
                  <div className="flex w-full h-full items-start justify-between gap-1">
                    <Tooltip
                      content={
                        <div className="max-w-xs whitespace-normal wrap-break-word">
                          {localize({ lang, object: dashboard, key: "name" })}
                        </div>
                      }
                    >
                      <h3 className="text-start text-xl font-bold line-clamp-2">
                        {localize({ object: dashboard, key: "name", lang }) ||
                          ""}
                      </h3>
                    </Tooltip>
                  </div>
                </CarouselSlide>
              ))}
            </Carousel>

            {selectedDashboardId ? (
              <EmbedDashboard
                key={selectedDashboardId}
                dashboardId={selectedDashboardId}
                BASE_BACKEND_API={BASE_BACKEND_API}
                flourishHtml={flourishHtml}

              />
            ) : null}
          </>
        )}
      </section>
    </div>
  );
}
