"use client";

import { ContentModal } from "@/components";
import { Button, useDisclosure } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Plus } from "lucide-react";
import React, { Fragment } from "react";

export function AddSectionComponent() {
  const { locale } = useI18n();
  const createSectionDisclosure = useDisclosure();
  const { addNewSubTopic } = locale.user.topics;

  return (
    <Fragment>
      <Button
        size="sm"
        className="ms-auto"
        startContent={<Plus />}
        color="primary"
        onPress={createSectionDisclosure.onOpen}
      >
        {addNewSubTopic}
      </Button>

      <ContentModal
        isOpen={createSectionDisclosure.isOpen}
        onOpenChange={createSectionDisclosure.onOpenChange}
        onClose={createSectionDisclosure.onClose}
        resourceType="section"
      />
    </Fragment>
  );
}
