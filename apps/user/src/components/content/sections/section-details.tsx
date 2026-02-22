"use client";

import { ContentCardActions, ContentModal } from "@/components";
import { useGetSectionFolders } from "@/hooks";
import { Button, Skeleton, useDisclosure } from "@heroui/react";
import { paginationLimit } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import { Section } from "@workspace/types";
import { ContentCard, ContentNodeChip, HeroCard } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { Plus } from "lucide-react";
import { useParams } from "next/navigation";
import React, { useMemo } from "react";

export function SectionDetails({ section }: { section?: Section | null }) {
  const { locale, lang } = useI18n();
  const { topicId, sectionId } = useParams();
  const createFolderDisclosure = useDisclosure();

  const { data, isPending, isRefetching } = useGetSectionFolders({
    topicId: topicId as string,
    sectionId: sectionId as string,
  });

  const { folders, addNewFolder, noFolders } = locale.user.topics;

  const { sectionName, sectionDescription, LucideIcon } = useMemo(() => {
    return {
      sectionName: localize({ key: "name", lang, object: section }) || "",
      sectionDescription:
        localize({ key: "description", lang, object: section }) || "",
      LucideIcon:
        getLucideIconComponent(section?.topic_metadata?.icon || "") || null,
    };
  }, [section, lang]);

  return (
    <div className="flex flex-col gap-4 p-5">
      <HeroCard
        endContent={
          <Button
            size="sm"
            startContent={<Plus />}
            color="primary"
            className="ms-auto"
            onPress={createFolderDisclosure?.onOpen}
          >
            {addNewFolder}
          </Button>
        }
      >
        <div className="flex items-center gap-2">
          {LucideIcon && <LucideIcon className="size-5" />}
          <h1 className="text-start font-bold text-lg">{sectionName}</h1>
          <ContentNodeChip type="section" />
        </div>

        <p className="text-start opacity-60">{sectionDescription}</p>
      </HeroCard>

      <h2 className="text-lg font-bold mt-5">{folders}</h2>

      <menu className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {(isPending || isRefetching) && (
          <>
            {Array.from({ length: paginationLimit.sections }).map(
              (_, index) => (
                <Skeleton key={index} className="min-h-32 rounded-lg" />
              ),
            )}
          </>
        )}

        {data?.data?.length === 0 && (
          <p className="text-center text-gray-500 col-span-full">{noFolders}</p>
        )}

        {data?.data?.map((folder) => (
          <ContentCard
            key={folder?.id}
            resource={folder}
            resourceType="folder"
            actions={
              <ContentCardActions
                resource={folder}
                resourceType="folder"
                parent={section?.id as string}
              />
            }
            className="min-h-32"
          />
        ))}
      </menu>

      <ContentModal
        isOpen={createFolderDisclosure?.isOpen}
        onOpenChange={createFolderDisclosure?.onOpenChange}
        onClose={createFolderDisclosure?.onClose}
        resourceType="folder"
        parent={section?.id as string}
      />
    </div>
  );
}
