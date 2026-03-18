"use client";

import { EmbedDashboard } from "@/components";
import { useGetSectionDashboards } from "@/hooks";
import { Skeleton, Tab, Tabs } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { WebTitle } from "@workspace/ui";
import React from "react";

export function SectionDashboards({ sectionId }: { sectionId: string }) {
  const { locale, lang } = useI18n();
  const { dashboardTitle } = locale.web.section;
  const { data: dashboards, isLoading: dashboardsLoading } =
    useGetSectionDashboards({
      sectionId,
    });

  const { empty } = locale.common.global;

  return (
    <div className="bg-gray-4 rounded-lg py-5 w-full">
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

        {!dashboardsLoading &&
          dashboards?.data &&
          dashboards.data.length > 0 && (
            <Tabs
              variant="underlined"
              color="primary"
              size="lg"
              className="w-full"
            >
              {dashboards?.data.map((dashboard) => (
                <Tab
                  key={dashboard?.id}
                  title={
                    localize({ object: dashboard, key: "name", lang }) || ""
                  }
                >
                  <EmbedDashboard dashboardId={dashboard?.id || ""} />
                </Tab>
              ))}
            </Tabs>
          )}
      </section>
    </div>
  );
}
