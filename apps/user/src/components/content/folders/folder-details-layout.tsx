"use client";

import { FolderDetailsActions } from "@/components";
import { Tab, Tabs } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Folder } from "@workspace/types";
import {
  ContentNodeChip,
  HeroCard,
  WorkflowStatusChip,
} from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { useParams, usePathname } from "next/navigation";
import React, { useMemo } from "react";

export function FolderDetailsLayout({
  folder,
  children,
}: {
  folder?: Folder | null;
  children: React.ReactNode;
}) {
  const { lang, locale } = useI18n();
  const { topicId, sectionId, folderId } = useParams();
  const { push } = useCustomRouter();
  const pathname = usePathname();
  const folderTabs = (
    locale.user.datasets as {
      folderTabs?: { datasets?: string; metadata?: string };
    }
  ).folderTabs;
  const isMetadataPage = pathname?.includes("/metadata");

  const { folderName, folderDescription, LucideIcon } = useMemo(() => {
    return {
      folderName: localize({ key: "name", lang, object: folder }) || "",
      folderDescription:
        localize({ key: "description", lang, object: folder }) || "",
      LucideIcon:
        getLucideIconComponent(folder?.topic_metadata?.icon || "") || null,
    };
  }, [folder, lang]);

  const folderDetailsHref = useMemo(() => {
    if (
      typeof folderId !== "string" ||
      typeof topicId !== "string" ||
      typeof sectionId !== "string"
    ) {
      return "";
    }

    return UserRoutes.FOLDER_DETAILS_PAGE.replace("TOPIC_ID", topicId)
      .replace("SECTION_ID", sectionId)
      .replace("FOLDER_ID", folderId);
  }, [folderId, topicId, sectionId]);

  const folderMetadataHref = useMemo(() => {
    if (
      typeof folderId !== "string" ||
      typeof topicId !== "string" ||
      typeof sectionId !== "string"
    ) {
      return "";
    }

    return UserRoutes.FOLDER_METADATA_PAGE.replace("TOPIC_ID", topicId)
      .replace("SECTION_ID", sectionId)
      .replace("FOLDER_ID", folderId);
  }, [folderId, topicId, sectionId]);

  const selectedTabKey = isMetadataPage ? "metadata" : "details";

  return (
    <div className="flex flex-col gap-4 p-5">
      <HeroCard>
        <div className="flex items-center gap-2">
          {LucideIcon && <LucideIcon className="size-5" />}
          <h1 className="text-start text-lg font-bold">{folderName}</h1>

          <ContentNodeChip type="folder" />
          <WorkflowStatusChip status={folder?.status} />
        </div>

        <p className="text-start opacity-60">{folderDescription}</p>
      </HeroCard>

      <Tabs
        color="primary"
        variant="underlined"
        selectedKey={selectedTabKey}
        onSelectionChange={(key) => {
          if (key === "metadata") {
            push({ href: folderMetadataHref });
            return;
          }
          push({ href: folderDetailsHref });
        }}
      >
        <Tab key="details" title={folderTabs?.datasets ?? locale.user.datasets.hero.title} className="font-bold" />
        <Tab
          key="metadata"
          title={folderTabs?.metadata ?? "Metadata"}
          className="font-bold"
        />
      </Tabs>

      {!isMetadataPage && <FolderDetailsActions folder={folder} />}

      {children}
    </div>
  );
}
