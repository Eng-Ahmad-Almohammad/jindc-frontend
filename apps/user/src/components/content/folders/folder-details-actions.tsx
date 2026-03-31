"use client";

import { isAuthorized } from "@/auth";
import { useAuthStore, useDatasetStore } from "@/stores";
import { Button } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { Folder } from "@workspace/types";
import { FeatureBlockedMessage } from "@workspace/ui";
import { Plus } from "lucide-react";
import { useParams, usePathname } from "next/navigation";
import React, { useMemo } from "react";

export function FolderDetailsActions({
  folder,
}: {
  folder?: Folder | null;
}) {
  const { locale } = useI18n();
  const pathname = usePathname();
  const { folderId } = useParams();
  const { push } = useCustomRouter();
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

  if (!isFolderUnpublished && canWriteDataset) {
    return (
      <Button
        size="sm"
        color="primary"
        startContent={<Plus className="size-4" />}
        className="ms-auto"
        onPress={handleAddNewDataset}
      >
        {addNewDataset.addNewDataset}
      </Button>
    );
  }

  if (isFolderUnpublished) {
    return (
      <FeatureBlockedMessage
        feature={disabledReasons.cannotCreateDatasetUnpublishedFolder}
        onlyProvidedMessage
      />
    );
  }

  return null;
}
