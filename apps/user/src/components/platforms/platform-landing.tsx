"use client";

import { BASE_BACKEND_API } from "@/constants";
import { Button, useDisclosure } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useGetPlatforms } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { Platform } from "@workspace/types";
import { BreadcrumbsComponent } from "@workspace/ui";
import { Plus } from "lucide-react";
import React, { useState } from "react";

import { AddModal } from "./add-modal";
import { EditModal } from "./edit-modal";
import { PlatformTable } from "./platform-table";

export function PlatformLanding() {
  const { locale } = useI18n();
  const { data: platforms } = useGetPlatforms({
    BASE_BACKEND_API,
    isPublic: false,
  });
  const dummyPlatforms = platforms?.data ?? [];
  const [editPlatform, setEditPlatform] = useState<Platform | null>(null);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const {
    isOpen: isEditOpen,
    onOpen: onEditOpen,
    onOpenChange: onEditOpenChange,
  } = useDisclosure();

  const { title, addNewPlatform, breadcrumbs } = locale.user.platformManagement;

  const crumbs = [
    { route: UserRoutes.HOME_PAGE, title: breadcrumbs.home },
    { route: UserRoutes.PLATFORMS_PAGE, title: breadcrumbs.platforms },
  ];

  const handleEdit = (platform: Platform) => {
    setEditPlatform(platform);
    onEditOpen();
  };

  return (
    <section className="flex flex-col gap-4 p-10">
      <BreadcrumbsComponent crumbs={crumbs} />

      <div className="p-6 bg-white dark:bg-dark-gray-2 rounded-lg shadow-md">
        <div className="flex justify-between mb-4">
          <h1 className="text-2xl font-bold">{title}</h1>

          <Button
            size="sm"
            startContent={<Plus className="size-4" />}
            color="primary"
            onPress={onOpen}
          >
            {addNewPlatform}
          </Button>
        </div>

        <PlatformTable platforms={dummyPlatforms} onEdit={handleEdit} />

        <AddModal isOpen={isOpen} onOpenChange={onOpenChange} />

        <EditModal
          isOpen={isEditOpen}
          onOpenChange={onEditOpenChange}
          platform={editPlatform}
        />
      </div>
    </section>
  );
}
