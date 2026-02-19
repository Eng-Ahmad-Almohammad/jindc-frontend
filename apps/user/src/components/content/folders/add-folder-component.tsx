"use client";

import { isAuthorized } from "@/auth";
import { ContentModal } from "@/components";
import { useAuthStore } from "@/stores";
import { Button, useDisclosure } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Section } from "@workspace/types";
import { FeatureBlockedMessage } from "@workspace/ui";
import { Plus } from "lucide-react";
import React, { Fragment, useMemo } from "react";

export function AddFolderComponent({ section }: { section?: Section | null }) {
  const { locale } = useI18n();
  const createFolderDisclosure = useDisclosure();
  const { permissionsMatrix } = useAuthStore();

  const { addNewFolder } = locale.user.topics;
  const { disabledReasons } = locale.user.topics;

  const isSectionUnpublished =
    !section?.status || section?.status !== "completed";

  const { canWriteFolder } = useMemo(() => {
    return {
      canWriteFolder: isAuthorized({
        permissions: ["content.contentnode.write_contentnode"],
        permissionsMatrix,
      }),
    };
  }, [permissionsMatrix]);

  if (!canWriteFolder) return null;

  return (
    <Fragment>
      {!isSectionUnpublished && (
        <Button
          size="sm"
          startContent={<Plus />}
          color="primary"
          className="ms-auto"
          onPress={createFolderDisclosure.onOpen}
        >
          {addNewFolder}
        </Button>
      )}

      {isSectionUnpublished && (
        <FeatureBlockedMessage
          feature={disabledReasons.cannotCreateFolderUnpublishedSection}
          onlyProvidedMessage
        />
      )}

      <ContentModal
        isOpen={createFolderDisclosure.isOpen}
        onOpenChange={createFolderDisclosure.onOpenChange}
        onClose={createFolderDisclosure.onClose}
        resourceType="folder"
        parent={section?.id as string}
      />
    </Fragment>
  );
}
