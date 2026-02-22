"use client";

import { SectionDetailsTabsNavigator } from "@/components";
import { SectionProvider } from "@/components";
import { localize, useI18n } from "@workspace/i18n";
import { Section } from "@workspace/types";
import { ContentNodeChip, HeroCard, WorkflowStatusChip } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { useParams } from "next/navigation";
import React, { useMemo } from "react";

export function SectionDetailsLayout({
  section,
  children,
}: {
  section?: Section | null;
  children: React.ReactNode;
}) {
  const { lang } = useI18n();
  const { folderId } = useParams();

  const { sectionName, sectionDescription, LucideIcon } = useMemo(() => {
    return {
      sectionName: localize({ key: "name", lang, object: section }) || "",
      sectionDescription:
        localize({ key: "description", lang, object: section }) || "",
      LucideIcon:
        getLucideIconComponent(section?.topic_metadata?.icon || "") || null,
    };
  }, [section, lang]);

  if (folderId) {
    return <SectionProvider section={section}>{children}</SectionProvider>;
  }

  return (
    <SectionProvider section={section}>
      <div className="flex flex-col gap-4 p-5">
        <HeroCard>
          <div className="flex items-center gap-2">
            {LucideIcon && <LucideIcon className="size-5" />}
            <h1 className="text-start text-lg font-bold">{sectionName}</h1>

            <ContentNodeChip type="section" />
            <WorkflowStatusChip status={section?.status} />
          </div>

          <p className="text-start opacity-60">{sectionDescription}</p>
        </HeroCard>

        <SectionDetailsTabsNavigator />

        {children}
      </div>
    </SectionProvider>
  );
}
