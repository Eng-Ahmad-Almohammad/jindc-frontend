"use client";

import { isAuthorized } from "@/auth";
import { ContentModal } from "@/components";
import { SectionDetailsTabsNavigator } from "@/components";
import { useAuthStore } from "@/stores";
import { Button, useDisclosure } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { Section } from "@workspace/types";
import { ContentNodeChip, HeroCard } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { Plus } from "lucide-react";
import { useParams } from "next/navigation";
import React, { useMemo } from "react";

export function SectionDetailsLayout({
  section,
  children,
}: {
  section?: Section | null;
  children: React.ReactNode;
}) {
  const { locale, lang } = useI18n();
  const { addNewFolder } = locale.user.topics;
  const { folderId } = useParams();
  const createFolderDisclosure = useDisclosure();
  const { permissionsMatrix } = useAuthStore();

  const { sectionName, sectionDescription, LucideIcon } = useMemo(() => {
    return {
      sectionName: localize({ key: "name", lang, object: section }) || "",
      sectionDescription:
        localize({ key: "description", lang, object: section }) || "",
      LucideIcon:
        getLucideIconComponent(section?.topic_metadata?.icon || "") || null,
    };
  }, [section, lang]);

  const { canWriteFolder } = useMemo(() => {
    return {
      canWriteFolder: isAuthorized({
        permissions: ["content.contentnode.write_contentnode"],
        permissionsMatrix,
      }),
    };
  }, [permissionsMatrix]);

  if (folderId) return children;

  return (
    <div className="flex flex-col gap-4 p-5">
      <HeroCard
        endContent={
          canWriteFolder && (
            <Button
              size="sm"
              startContent={<Plus />}
              color="primary"
              className="ms-auto"
              onPress={createFolderDisclosure.onOpen}
            >
              {addNewFolder}
            </Button>
          )
        }
      >
        <div className="flex items-center gap-2">
          {LucideIcon && <LucideIcon className="size-5" />}
          <h1 className="text-start text-lg font-bold">{sectionName}</h1>
          <ContentNodeChip type="section" />
        </div>

        <p className="text-start opacity-60">{sectionDescription}</p>
      </HeroCard>

      <SectionDetailsTabsNavigator />

      {children}

      <ContentModal
        isOpen={createFolderDisclosure.isOpen}
        onOpenChange={createFolderDisclosure.onOpenChange}
        onClose={createFolderDisclosure.onClose}
        resourceType="folder"
      />
    </div>
  );
}
