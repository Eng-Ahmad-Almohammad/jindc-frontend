"use client";

import { EmbedDashboard } from "@/components";
import { useGetSectionDashboards } from "@/hooks";
import { Accordion, AccordionItem } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { WebTitle } from "@workspace/ui";
import React from "react";

export function SectionDashboards({ sectionId }: { sectionId: string }) {
  const { locale, lang } = useI18n();
  const { dashboardTitle } = locale.web.section;
  const { data: dashboards } = useGetSectionDashboards({
    sectionId,
  });

  const { empty } = locale.common.global;

  return (
    <div className="bg-gray-4 rounded-lg py-5 w-full">
      <WebTitle title={dashboardTitle} />

      <section className="w-full flex flex-col gap-4">
        {dashboards?.data?.length === 0 && (
          <p className="mx-auto">{empty?.dashboards}</p>
        )}

        {dashboards?.data && dashboards.data.length > 0 && (
          <Accordion variant="splitted">
            {dashboards?.data?.map((dashboard) => (
              <AccordionItem
                key={dashboard?.id}
                title={localize({ object: dashboard, key: "name", lang }) || ""}
              >
                <EmbedDashboard dashboardId={dashboard?.id || ""} />
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </section>
    </div>
  );
}
