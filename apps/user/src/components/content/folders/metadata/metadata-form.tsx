"use client";

import { zodResolver } from "@hookform/resolvers/zod";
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
import { Button, addToast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { UnauthorizedAlert } from "@workspace/ui";
import { useParams } from "next/navigation";
import React, { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import {
  BasicInfoSection,
  EntitiesAndSourcesSection,
  RelatedConceptsTermsSection,
  TechnicalAndMethodologicalSection,
} from "@/components";
import { folderMetadataFormSchema } from "@/schemas/folder-metadata-form-schema";
import type {
  FolderMetadataFormLocale,
  MetadataFormInput,
  MetadataFormValues,
} from "@/types/folder-metadata";
import { useAuthStore } from "@/stores/auth-store";
import { isAuthorized } from "@/auth/is-authorized";
export function MetadataForm() {
  const { folderId } = useParams<{ folderId: string }>();
  const { locale } = useI18n();
  const queryClient = useQueryClient();
  const folderMetadataForm = (
    locale.user.datasets as {
      folderMetadataForm?: FolderMetadataFormLocale;
    }
  ).folderMetadataForm;
  const { buttons } = locale.common.global;

  const schema = useMemo(
    () => folderMetadataFormSchema({ locale }),
    [locale],
  );
  const { permissionsMatrix } = useAuthStore();

  const { control, handleSubmit, reset } = useForm<
    MetadataFormInput,
    unknown,
    MetadataFormValues
  >({
    resolver: zodResolver(schema),
    defaultValues: emptyMetadataFormValues,
  });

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

  const { data: tableMetadataResponse } = useGetTableMetadata({
    folderId,
    enabled: !!folderId && canReadTableMetadata,
  });
  const { mutateAsync: createTableMetadata, isPending: isCreatingTableMetadata } =
    useCreateTableMetadata();
  const { mutateAsync: updateTableMetadata, isPending: isUpdatingTableMetadata } =
    useUpdateTableMetadata();

  useEffect(() => {
    const tableMetadata = tableMetadataResponse?.data;

    if (!tableMetadata) {
      reset(emptyMetadataFormValues);
      return;
    }

    reset(
      mapTableMetadataToFormValues({
        metadata: tableMetadata,
      }),
    );
  }, [reset, tableMetadataResponse]);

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
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 p-5 bg-white rounded-2xl shadow-sm dark:bg-gray-8">
        <BasicInfoSection
          control={control}
          folderMetadataForm={folderMetadataForm}
          isDisabled={!canWriteTableMetadata}
        />
        <EntitiesAndSourcesSection
          control={control}
          folderMetadataForm={folderMetadataForm}
          isDisabled={!canWriteTableMetadata}
        />
        <TechnicalAndMethodologicalSection
          control={control}
          folderMetadataForm={folderMetadataForm}
          isDisabled={!canWriteTableMetadata}
        />
        <RelatedConceptsTermsSection
          control={control}
          folderMetadataForm={folderMetadataForm}
          isDisabled={!canWriteTableMetadata}
        />

        {canWriteTableMetadata && (
          <div className="flex justify-end">
            <Button
              type="submit"
              color="primary"
              className="min-w-32"
              isLoading={isCreatingTableMetadata || isUpdatingTableMetadata}
              isDisabled={
                isCreatingTableMetadata || isUpdatingTableMetadata || !folderId
              }
            >
              {buttons?.save ?? "Save"}
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}