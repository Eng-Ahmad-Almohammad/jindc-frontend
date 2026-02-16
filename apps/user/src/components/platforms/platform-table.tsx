"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useDeletePlatform } from "@/hooks";
import {
  Button,
  Spinner,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Tooltip,
  addToast,
  useDisclosure,
} from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useGetPlatforms } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { Platform } from "@workspace/types";
import { ConfirmationModal, MultilingualLink } from "@workspace/ui";
import { Edit2, Trash2 } from "lucide-react";
import React, { Fragment, useState } from "react";

export function PlatformTable({
  onEdit,
}: {
  onEdit: (platform: Platform) => void;
}) {
  const { locale, lang } = useI18n();
  const queryClient = useQueryClient();

  const { data: platforms, isPending } = useGetPlatforms({
    BASE_BACKEND_API,
    isPublic: false,
  });

  const { mutateAsync: deletePlatform, isPending: isDeleting } =
    useDeletePlatform();

  const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(
    null,
  );

  const { buttons } = locale.common.global;
  const { platformTable } = locale.user.platformManagement;

  const headers = [
    { label: platformTable.nameAr, key: "name_ar" },
    { label: platformTable.nameEn, key: "name_en" },
    { label: platformTable.url, key: "url" },
    { label: platformTable.action, key: "action" },
  ];

  const handleDelete = async () => {
    const response = await deletePlatform({
      platformId: selectedPlatform?.id || "",
    });

    if (response?.success) {
      setSelectedPlatform(null);
      onClose();

      setTimeout(async () => {
        await queryClient.invalidateQueries({
          queryKey: ["GetPlatforms"],
        });
        await queryClient.refetchQueries({
          queryKey: ["GetPlatforms"],
        });
      }, 500);
    }

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });
  };

  return (
    <Fragment>
      <Table>
        <TableHeader>
          {headers?.map((item) => (
            <TableColumn key={item.key}>{item.label}</TableColumn>
          ))}
        </TableHeader>

        <TableBody
          isLoading={isPending}
          loadingState={isPending ? "loading" : "idle"}
          loadingContent={<Spinner color="primary" size="lg" />}
        >
          {(platforms?.data || [])?.map((platform) => (
            <TableRow key={platform.id}>
              <TableCell>{platform.name_ar}</TableCell>
              <TableCell>{platform.name_en}</TableCell>

              <TableCell>
                <MultilingualLink
                  href={platform.url}
                  lang={lang}
                  isExternal={true}
                  className="text-primary hover:underline"
                >
                  {platform.url}
                </MultilingualLink>
              </TableCell>

              <TableCell>
                <div className="flex items-center gap-2">
                  <Tooltip content={buttons?.edit}>
                    <Button
                      isIconOnly
                      size="sm"
                      color="primary"
                      startContent={<Edit2 className="size-4 text-white" />}
                      onPress={() => onEdit(platform)}
                    />
                  </Tooltip>

                  <Tooltip content={buttons?.delete}>
                    <Button
                      isIconOnly
                      size="sm"
                      color="danger"
                      variant="ghost"
                      isDisabled={isDeleting}
                      startContent={<Trash2 className="size-4" />}
                      onPress={() => {
                        setSelectedPlatform(platform);
                        onOpen();
                      }}
                    />
                  </Tooltip>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <ConfirmationModal
        title={platformTable.deleteTitle}
        content={platformTable.deleteContent}
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        confirmBtn={{
          isLoading: isDeleting,
          isDisabled: isDeleting,
          disabled: isDeleting,
          onPress: handleDelete,
        }}
        declineBtn={{
          onPress: onClose,
          isDisabled: isDeleting,
          disabled: isDeleting,
        }}
      />
    </Fragment>
  );
}
