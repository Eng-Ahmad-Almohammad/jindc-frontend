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
import { useI18n } from "@workspace/i18n";
import { Platform } from "@workspace/types";
import { Edit2, ExternalLink, Plus, Trash2 } from "lucide-react";
import React, { useState } from "react";

import { AddModal } from "./add-modal";
import { EditModal } from "./edit-modal";

export function PlatformLanding() {
  const { locale } = useI18n();
  const { buttons } = locale.common.global;
  const queryClient = useQueryClient();
  const { data: platforms } = useGetPlatforms();
  const dummyPlatforms = platforms?.data ?? [];
  const [isOpen, setIsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editPlatform, setEditPlatform] = useState<Platform | null>(null);
  const { mutateAsync: deletePlatform } =
    useDeletePlatform();
  const handleEdit = (platform: Platform) => {
    console.log("Edit platform:", platform);
    setEditPlatform(platform);
    setIsEditOpen(true);
  };

  const handleDelete = async (platform: Platform) => {
    console.log("Delete platform:", platform);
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
    <>
      <div className="p-6">
        <div className="flex justify-end mb-4">
          <Button
            size="sm"
            startContent={<Plus className="size-4" />}
            color="primary"
            onPress={handleAdd}
          >
            Add Platform
          </Button>
        </div>
        <Table aria-label="جدول المنصات">
          <TableHeader>
            <TableColumn>الاسم بالعربية</TableColumn>
            <TableColumn>Name English</TableColumn>
            <TableColumn>Link</TableColumn>
            <TableColumn>Action</TableColumn>
          </TableHeader>
          <TableBody>
            {dummyPlatforms.map((platform) => (
              <TableRow key={platform.id}>
                <TableCell>{platform.name_ar}</TableCell>
                <TableCell>{platform.name_en}</TableCell>
                <TableCell>
                  <Button
                    size="sm"
                    variant="light"
                    color="primary"
                    endContent={<ExternalLink className="size-4" />}
                    onPress={() => handleLinkClick(platform.url)}
                  >
                    {platform.url}
                  </Button>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Tooltip content={buttons?.edit}>
                      <Button
                        isIconOnly
                        size="sm"
                        variant="flat"
                        color="warning"
                        startContent={<Edit2 className="size-4" />}
                        onPress={() => handleEdit(platform)}
                      />
                    </Tooltip>
                    <Tooltip content={buttons?.delete}>
                      <Button
                        isIconOnly
                        size="sm"
                        variant="flat"
                        color="danger"
                        startContent={<Trash2 className="size-4" />}
                        onPress={() => handleDelete(platform)}
                      />
                    </Tooltip>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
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
    </>
  );
}
