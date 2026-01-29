"use client";

import { useGetPlatforms } from "@/hooks";
import { useDeletePlatform } from "@/hooks";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Tooltip,
} from "@heroui/react";
import { addToast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Platform } from "@workspace/types";
import { BreadcrumbsComponent } from "@workspace/ui";
import { Edit2, ExternalLink, Plus, Trash2 } from "lucide-react";
import React, { useState } from "react";

import { AddModal } from "./add-modal";
import { EditModal } from "./edit-modal";
import { PlatformTable } from "./platform-table";

export function PlatformLanding() {
  const { locale } = useI18n();
  const { buttons } = locale.common.global;
  const queryClient = useQueryClient();
  const { data: platforms } = useGetPlatforms();
  const dummyPlatforms = platforms?.data ?? [];
  const [isOpen, setIsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editPlatform, setEditPlatform] = useState<Platform | null>(null);
  const { mutateAsync: deletePlatform } = useDeletePlatform();
  const handleEdit = (platform: Platform) => {
    console.log("Edit platform:", platform);
    setEditPlatform(platform);
    setIsEditOpen(true);
  };
  const { title, addNewPlatform, breadcrumbs } = locale.user.platformManagement;
  const crumbs = [
    { route: UserRoutes.HOME_PAGE, title: breadcrumbs.home },
    { route: UserRoutes.PLATFORMS_PAGE, title: breadcrumbs.platforms },
  ];
  const handleDelete = async (platform: Platform) => {
    const response = await deletePlatform({ platformId: platform.id });
    if (response?.success) {
      addToast({
        title: response?.message,
        color: "success",
      });
      // Refresh the platforms list
      queryClient.invalidateQueries({ queryKey: ["GetPlatforms"] });
    } else {
      addToast({
        title: response?.message || "Error deleting platform",
        color: "danger",
      });
    }
  };

  const handleLinkClick = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleAdd = () => {
    setIsOpen(true);
  };

  return (
    <section className="p-4 m-7">
      <BreadcrumbsComponent crumbs={crumbs} />
      <div className="p-6 bg-white rounded-lg shadow-md">
        <div className="flex justify-between mb-4">
          <h1 className="text-2xl font-bold">{title}</h1>
          <Button
            size="sm"
            startContent={<Plus className="size-4" />}
            color="primary"
            onPress={handleAdd}
          >
            {addNewPlatform}
          </Button>
        </div>
        <PlatformTable
          platforms={dummyPlatforms}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onLinkClick={handleLinkClick}
        />
        <AddModal isOpen={isOpen} onOpenChange={setIsOpen} />
        <EditModal
          isOpen={isEditOpen}
          onOpenChange={(open) => {
            setIsEditOpen(open);
            if (!open) {
              setEditPlatform(null);
            }
          }}
          platform={editPlatform}
        />
      </div>
    </section>
  );
}
