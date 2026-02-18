"use client";

import { isAuthorized } from "@/auth";
import { useAuthStore } from "@/stores";
import { Button, useDisclosure } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Platform } from "@workspace/types";
import { BreadcrumbsComponent, UnauthorizedAlert } from "@workspace/ui";
import { Plus } from "lucide-react";
import React, { useMemo, useState } from "react";

import { AddModal } from "./add-modal";
import { EditModal } from "./edit-modal";
import { PlatformTable } from "./platform-table";

export function PlatformLanding() {
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();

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

  const canWritePlatform = useMemo(
    () =>
      isAuthorized({
        permissions: ["cms.platform.write_platform"],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  const handleEdit = (platform: Platform) => {
    setEditPlatform(platform);
    onEditOpen();
  };

  return (
    <section className="flex flex-col gap-4 p-10">
      <BreadcrumbsComponent crumbs={crumbs} />

      {!canWritePlatform && <UnauthorizedAlert />}

      {canWritePlatform && (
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

          <PlatformTable onEdit={handleEdit} />

          <AddModal isOpen={isOpen} onOpenChange={onOpenChange} />

          <EditModal
            isOpen={isEditOpen}
            onOpenChange={onEditOpenChange}
            platform={editPlatform}
          />
        </div>
      )}
    </section>
  );
}
