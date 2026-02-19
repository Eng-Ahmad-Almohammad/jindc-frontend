"use client";

import { isAuthorized } from "@/auth";
import { ContentModal } from "@/components";
import { useAuthStore } from "@/stores";
import { Button, useDisclosure } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";
import { FeatureBlockedMessage } from "@workspace/ui";
import { Plus } from "lucide-react";
import React, { Fragment, useMemo } from "react";

export function AddSectionComponent({ topic }: { topic?: Topic | null }) {
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const createSectionDisclosure = useDisclosure();

  const isTopicUnpublished = !topic?.status || topic?.status !== "completed";
  const { addNewSubTopic } = locale.user.topics;
  const { disabledReasons } = locale.user.topics;

  const canWrite = useMemo(
    () =>
      isAuthorized({
        permissions: ["content.contentnode.write_contentnode"],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  if (!canWrite) return null;

  return (
    <Fragment>
      {!isTopicUnpublished && (
        <Button
          size="sm"
          className="ms-auto"
          startContent={<Plus />}
          color="primary"
          onPress={createSectionDisclosure.onOpen}
          isDisabled={isTopicUnpublished}
        >
          {addNewSubTopic}
        </Button>
      )}

      {isTopicUnpublished && (
        <FeatureBlockedMessage
          feature={disabledReasons.cannotCreateSectionUnpublishedTopic}
          onlyProvidedMessage
        />
      )}

      <ContentModal
        isOpen={createSectionDisclosure.isOpen}
        onOpenChange={createSectionDisclosure.onOpenChange}
        onClose={createSectionDisclosure.onClose}
        resourceType="section"
        parent={topic?.id as string}
      />
    </Fragment>
  );
}
