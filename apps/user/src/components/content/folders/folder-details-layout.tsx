"use client";

import { isAuthorized } from "@/auth";
import { useAuthStore, useDatasetStore } from "@/stores";
import { Button } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { Folder } from "@workspace/types";
import {
  ContentNodeChip,
  FeatureBlockedMessage,
  HeroCard,
  WorkflowStatusChip,
} from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { Plus } from "lucide-react";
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
  const { folderId } = useParams();
  const { push } = useCustomRouter();
  const pathname = usePathname();
  const { permissionsMatrix } = useAuthStore();

  const { setHref, setIsNodeLocked, appendToDatasetDraft, clearDatasetDraft } =
    useDatasetStore();

  const isFolderUnpublished = !folder?.status || folder?.status !== "completed";
  const { addNewDataset } = locale.user.datasets;
  const { disabledReasons } = locale.user.topics;

  const { canWriteDataset } = useMemo(
    () => ({
      canWriteDataset: isAuthorized({
        permissions: ["superset_integration.dataset.write_dataset"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  const handleAddNewDataset = () => {
    const hrefToNavigate = pathname?.slice(3);

    clearDatasetDraft();
    appendToDatasetDraft({
      node: folderId as string,
      node_name_en: folder?.name_en || "",
      node_name_ar: folder?.name_ar || "",
    });
    setIsNodeLocked(true);
    setHref(hrefToNavigate);

    push({ href: UserRoutes.DATASETS_CREATE_PAGE_STEP_1 });
  };

  const { folderName, folderDescription, LucideIcon } = useMemo(() => {
    return {
      folderName: localize({ key: "name", lang, object: folder }) || "",
      folderDescription:
        localize({ key: "description", lang, object: folder }) || "",
      LucideIcon:
        getLucideIconComponent(folder?.topic_metadata?.icon || "") || null,
    };
  }, [folder, lang]);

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

      {!isFolderUnpublished && canWriteDataset && (
        <Button
          size="sm"
          color="primary"
          startContent={<Plus className="size-4" />}
          className="ms-auto"
          onPress={handleAddNewDataset}
        >
          {addNewDataset.addNewDataset}
        </Button>
      )}

      {isFolderUnpublished && (
        <FeatureBlockedMessage
          feature={disabledReasons.cannotCreateDatasetUnpublishedFolder}
          onlyProvidedMessage
        />
      )}

      {children}
    </div>
  );
}
