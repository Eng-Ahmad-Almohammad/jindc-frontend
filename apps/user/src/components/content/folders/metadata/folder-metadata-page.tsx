"use client";

import { useI18n } from "@workspace/i18n";
import React, { useMemo } from "react";
import { useAuthStore } from "@/stores/auth-store";
import { isAuthorized } from "@/auth/is-authorized";
import {
  emptyMetadataFormValues,
  mapMetadataFormValuesToCreatePayload,
  mapTableMetadataToFormValues,
} from "@/hooks/helpers";
import {
  useCreateTableMetadata,
  useGetTableMetadata,
  useUpdateTableMetadata,
} from "@/hooks";
import { addToast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { MetadataForm, UnauthorizedAlert } from "@workspace/ui";
import { useParams } from "next/navigation";
import type {
  MetadataFormValues,
} from "@workspace/types";

export function FolderMetadataPage() {
  const { permissionsMatrix } = useAuthStore();
  const { folderId } = useParams<{ folderId: string }>();
  const { locale } = useI18n();
  const { mutateAsync: createTableMetadata, isPending: isCreatingTableMetadata } =
  useCreateTableMetadata();
const { mutateAsync: updateTableMetadata, isPending: isUpdatingTableMetadata } =
  useUpdateTableMetadata();

  const folderTabs = (
    locale.user.datasets as {
      folderTabs?: { metadata?: string; metadataPlaceholder?: string };
    }
  ).folderTabs;
  const { canWriteTableMetadata, canReadTableMetadata } = useMemo(
    () => ({
      canWriteTableMetadata: isAuthorized({
        permissions: ["content.contentnode.write_contentnode"],
        permissionsMatrix,
      }),
      canReadTableMetadata: isAuthorized({
        permissions: ["content.contentnode.read_contentnode"],
        permissionsMatrix,
        operation: "or",
      }),
    }),
    [permissionsMatrix],
  );
  const queryClient = useQueryClient();

  const { data: tableMetadataResponse, isLoading: isLoadingTableMetadata } = useGetTableMetadata({
    folderId,
    enabled: !!folderId && canReadTableMetadata,
  });
  const onSubmit = async (data: MetadataFormValues) => {
    if (!folderId || !canWriteTableMetadata) {
      return;
    }

    const payload = mapMetadataFormValuesToCreatePayload({
      values: data,
      folderId,
    });
    const metadataId = tableMetadataResponse?.data?.id;

    const response = metadataId
      ? await updateTableMetadata({
          id: metadataId,
          data: payload,
        })
      : await createTableMetadata({
          data: payload,
        });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      queryClient.invalidateQueries({
        queryKey: ["GetTableMetadata", folderId],
      });
    }
  };
  if (!canReadTableMetadata) {
    return <UnauthorizedAlert />;
  }

  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-lg font-bold">{folderTabs?.metadata ?? "Metadata"}</h3>
      <MetadataForm
        initialValues={
          tableMetadataResponse?.data
            ? mapTableMetadataToFormValues({
                metadata: tableMetadataResponse.data,
              })
            : emptyMetadataFormValues
        }
        isEditMode={Boolean(tableMetadataResponse?.data)}
        isDisabled={!canWriteTableMetadata}
        isSubmitting={isCreatingTableMetadata || isUpdatingTableMetadata}
        showSaveButton={canWriteTableMetadata}
        onSubmit={onSubmit}
        isLoading={isLoadingTableMetadata}
      />
    </section>
  );
}
