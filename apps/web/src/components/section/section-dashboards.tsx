"use client";

import { EmbedDashboard } from "@/components";
import { useGetSectionDashboards } from "@/hooks";
import { useI18n } from "@workspace/i18n";
import React from "react";

export function SectionDashboards({ sectionId }: { sectionId: string }) {
  const { locale } = useI18n();

  const { data: dashboards } = useGetSectionDashboards({
    sectionId,
  });

  const { empty } = locale.common.global;

  return (
    <section className="w-full flex flex-col gap-4 pt-5 pb-10">
      {dashboards?.data?.length === 0 && (
        <p className="mx-auto">{empty?.dashboards}</p>
      )}

      {dashboards?.data?.map((dashboard) => (
        <EmbedDashboard key={dashboard?.id} dashboardId={dashboard?.id || ""} />
      ))}
    </section>
  );
}
